## Samasya

**Kaunse methods caller ke wagons badalte hain, aur kise naya banana padta hai?**

```text
Input   Output
2 3     9 5 9 5
5 9     12 12
1 1 2   5 0 2
2 1 3   12 5
3 2     12 0
```

Pehla swap do shared objects badalta hai, isliye `train` aur `register` dono 9 aur 5 dikhate hain. Wagon 2 ki empty copy ke baad `register[2]` load 0 wala naya object hai, jabki `train[2]` mein ab bhi 5 hai.

## Samasya samjho

- Objects ka array references rakhta hai, isliye do arrays ek hi object ka naam ho sakte hain.
- Method ko har reference ki copy milti hai.
- Program `emptyCopy` ka result sirf `register` mein rakhta hai.

> **Note:** wagon ko khud se swap karne par uska load waisa hi rehna chahiye.

## Hal tak pahuncho

### Example 1: wo swap jo kuch nahi karta

Maano `x` load 2 wale wagon ka naam hai aur `y` load 7 wale ka. Method ke andar parameters `a` aur `b` shuru mein `x` aur `y` ki copies hain. Agar method `a = b` kare, to sirf `a` doosre wagon par jaata hai; `x` abhi bhi pehle ka naam hai. Agar wo `a.load = 7` likhe, to reference ke raaste pehle wagon tak jaata hai, aur `x.load` ab 7 hai.

**Kyun ye example?** isse naam hilane aur object badalne ka farak dikhta hai.

### Brute force

Numbers ke do arrays rakho aur har position par ek flag ki dono entries abhi ek wagon hain ya nahi; flag laga ho to har change ke baad number doosri taraf copy karo. Chalta hai, par references jo kaam khud karte hain wo haath se banana padta hai.

### Optimal

`swapLoads` mein `a.load` ko local variable mein rakho, phir dono fields likho. Ye tab bhi sahi hai jab `a` aur `b` ek object hon. `add` `w` ka field likhta hai. `emptyCopy` `new Wagon(w.number, 0)` return karta hai aur `w` mein kuch nahi likhta. Har operation constant time ka hai.

## Code likho

Ek `Yard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n + q) hai.

Aam galti: `Wagon held = a; a = b; b = held;` likhna, jo method ke bahar kuch nahi badalta.

**Java diya hua object badal sakta hai, par wo variable kabhi nahi jisse diya gaya.**
