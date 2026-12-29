## Samasya

**Aisi calls rakho jo apne samay se pehle kisi ko na dikhein, aur jinka samay aa gaya unhe do, sabse pehli pehle.**

```text
Input           Output
10              sleep 20
book 0 b12 50   call -
book 5 a7 30    call b12
wait 10         no booking
due 29 5        sleep 5
book 29 a7 60   call a7
due 50 5        sleep -
cancel 51 b12
wait 55
due 61 5
wait 61
```

`a7` pehle 30 chahti hai, phir 60 par jaati hai. Purani entry nahi bajni chahiye, isliye 50 par sirf `b12` ko call milti hai aur 61 par `a7` ko. 10 par neend 20 seconds ki hai, us call tak jo tab sabse pehli thi.

## Samasya samjho

- Booking apne samay tak dikhti nahi, aur intezaar ke dauraan badal ya hat bhi sakti hai.
- `wait` worker ko theek utna sone deta hai jitna chahiye, har second poochne ki jagah.
- `limit` ek worker ko wo poori bheed lene se rokta hai jo ek hi minute par due ho.

> **Note:** Der se aaya worker koi call nahi khota. Call apne samay se aage hamesha due hai, sirf us pal par nahi.

## Hal tak pahuncho

### Example 1: ek call jo badalti hai

`s1` 40 book karti hai, number 1; `s2` 40 book karti hai, number 2; `s1` 70 par jaati hai, number 3. Heap me teen entries hain, par `s1` ka zinda number 3 hai. 40 par sabse upar number 1 hai: mari hui, phenk di. Number 2 zinda hai, isliye `s2` ko call milti hai. Ab upar number 3 hai, aur worker 30 seconds so sakta hai.

**Kyun ye example?** Isse dikhta hai ki mari hui entry upar aane par ek nazar leti hai, usse pehle kuch nahi.

### Brute force

Sirf zinda bookings list me rakho aur har sawaal par sort karo. 2000 bookings par har `due` sabko sort karta hai, chahe kuch due na ho.

### Optimal

(samay, number, seat) heap me daalo aur har seat ka zinda number yaad rakho. Upar wali entry istemal karne se pehle wo entries phenko jinka number zinda nahi. `due` aur `wait` yahi kadam use karte hain, isliye wo kabhi alag baat nahi kehte. Har entry heap me ek baar aati hai aur ek baar jaati hai.

## Code likho

Ek `WakeCalls` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log n) per booking, spread over all calls hai aur extra space O(bookings made) hai.

Aam galti: Mari hui entries `due` me saaf karna par `wait` me nahi. Calls sahi nikalti hain, isliye kaam poora lagta hai, par worker baar baar un bookings ke liye jaagta hai jo ab hain hi nahi.

**Delay queue me samay order deta hai, aur apna alag number zinda message ko purane se alag karta hai.**
