## Samasya

**Kai threads, jo alag alag cheez ka intezaar karte hain, ek monitor ko sahi tareeke se kaise share karein?**

```text
Input   Output
100 3   paid 1 waiting 0
W 30    paid none waiting 0
D 10    paid 2 waiting 0
W 50
```

Jab tak van 80 nahi laati, kisi ko paisa nahi mil sakta. Phir customer 2 ko 70 milta hai, aur agli van ke baad customers 1 aur 3 ko.

## Samasya samjho

- Har customer ki apni condition hai: rule usi ko chune tabhi.
- Ek badlaav se koi aur customer agla paane wala ban sakta hai.
- Jaagna sirf dobara dekhne ka signal hai.

> **Note:** `notifyAll` kisi ek thread ko nishaana nahi bana sakta, isliye har waiter khud faisla kar paana chahiye.

## Hal tak pahuncho

### Example 1: chhota customer bade ko paar karta hai

Drawer mein 0 hai. Customers 25 aur 8 maangte hain. Van 10 laati hai. Dono jaagte hain: pick 8 hai, kyunki 25 fit nahi. 25 wala phir so jaata hai. 8 wala khud paisa leta hai aur `notifyAll` call karta hai, 2 bachte hain.

**Kyun ye example?** dono threads ek hi monitor par alag cheezon ka intezaar karte hain.

### Brute force

Bina soye drawer par ghoomte rehne se processor busy rehta hai aur jo pehle chala wahi paisa le leta hai, to payment ka rule kho jaata hai.

### Optimal

Saare rukte customers ek list mein rakho. Ek `pick` method maujooda cash ke liye rule wala customer deta hai. Har thread khud ko jodta hai, `while (pick() != me) wait();` se loop karta hai, phir khud ko hataata hai, paisa leta hai, likhta hai aur `notifyAll` call karta hai. Deposit bhi `notifyAll` call karta hai. `pick` ek hi entry deta hai, isliye threads kisi bhi order mein jaagein, ek waqt par ek hi nikalta hai.

## Code likho

Ek `Window` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) for each wake hai aur extra space O(q) hai.

Aam galti: `while` ki jagah `if`, ya `notify` call karna jo aise customer ko jaga sakta hai jise abhi paisa nahi mil sakta aur sahi wala sota reh jaata hai.

**Loop mein wait karo, aur jab waiters alag cheez ka intezaar karein to sabko jagao.**
