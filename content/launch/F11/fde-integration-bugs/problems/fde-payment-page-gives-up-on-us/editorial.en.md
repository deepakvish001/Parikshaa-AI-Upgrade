## What we saw

One buyer pays for one lamp:

```
POST /page/pay {"order": "G-71"}    {"delivered": true, "tries": 3}
GET  /courier/parcels               P-1 G-71,  P-2 G-71
GET  /orders/G-71                   "paid": true, "parcel": "P-2"
```

Everyone is right: the page had to ask three times, the order is paid, and the courier did what it was told, twice.

## What to ask next

Put the clocks side by side. The page waits 250 ms. Our `200` goes out **after** the courier has answered, and the courier now takes 300 ms. In November it took 80, and nobody noticed that the page was waiting for the courier.

And while the first event is still at the courier, the second comes in, sees `parcel: null`, and books as well. Only the third finds a parcel there and gets its `200` at once.

## The repair

The page wants to know one thing: have you got it? That is true as soon as the payment is written down. So: write, answer, then work.

```js
change(order.no, { paid: true });
res.json({ received: true });
sendParcel(order.no);
```

It looks like moving one line. But the page's second and third try were, without anyone planning it, our safety net. With the `200` we have taken that net down, and three things are now ours:

- **The same event during the booking.** `underWay` remembers which order is at the courier just now.
- **An error after the answer.** No route is waiting for it any more. If nobody catches it, Node ends the whole program.
- **A stop in between.** At each start we look for what is `paid` and has no `parcel`. The list of open work is in the orders themselves; it needs no extra queue.

One gap stays. If our server dies after the courier has booked and before we write the number down, there will be a second parcel. Only the courier can close it, by accepting an order number as a key. Ask for it.

## Repairs that only look right

- **Give up on the courier after 60 ms.** The page would hear from us in time. But giving up is not calling off: the courier books, and we never learn the number.
- **Answer, then start the booking, done.** It passes every test on a quiet day. After the next update there are paid orders that nobody works on.
- **Ask the page to wait longer.** Perhaps they agree. Then the courier takes 600 ms.

## What to tell the customer

"The payment page waited for our courier, and nobody had planned that. Now we confirm at once. Please leave the address on. For the courier we have a list of the parcels booked twice since the 20th, and the second ones must be called off."

## How to see it sooner

Measure how long your webhook takes to answer and how much time the other side gives. If one is half of the other, it is time to act. And count the tries: an event that comes a second time is a message to you.

[[code-tabs]]
