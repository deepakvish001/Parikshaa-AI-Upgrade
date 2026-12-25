## Samasya

**Method apne object se utre to bhi object kaise yaad rakhe, aur subclass ka bhi maan rakhe?**

```text
Input               Output
2 5                 sold 4 left 6
K east 10           sold 3 left 3
K west 5            west sold 0 left 5
take 1 sell
press 1 4
borrow 1 2 3
direct 2 report 1
take 1 report
```

Button 1 `east` ka `sell` hai. Use `west` ke liye borrow karne se uska maalik nahi badalta.

## Samasya samjho

- `map` function ko item, index aur array ke saath call karta hai, aur bina `this` ke.
- `Premium` likhi hui hai aur sirf `sell` override karti hai.

> **Note:** bound function ka `this` `call` nahi badal sakta.

## Hal tak pahuncho

### Example 1: akela dabaaya gaya button

Kiosk `hill` mein 8 seats hain. Uska `refund` variable mein rakho aur seedhi call se 3 becho. Variable ko 1 ke saath dabaane par `back 1 left 6` aana chahiye, jabki call se pehle kuch nahi likha.

**Kyun ye example?** object ko function ke saath chalna padta hai.

### Brute force

Har use ko `(k) => kiosk.sell(k)` jaise arrow function mein lapeto. Ye chalta hai, par yahan program method ko hi utha leta hai, to class ko khud bachaav karna hai.

### Optimal

Constructor mein `this.sell = this.sell.bind(this)` likho aur baaki do ke liye bhi. `this.sell` prototype chain se milta hai, to Premium kiosk mein override hi bind hota hai, aur uska `super.sell` phir bhi chalta hai.

## Code likho

Ek `Kiosk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: field ki tarah `sell = (k) => ...` likhna. Field object par baithta hai aur subclass ka `sell` chhupa deta hai.

**Wahi method bind karo jo object ka asli hai, wo nahi jo tumhari class mein likha hai.**
