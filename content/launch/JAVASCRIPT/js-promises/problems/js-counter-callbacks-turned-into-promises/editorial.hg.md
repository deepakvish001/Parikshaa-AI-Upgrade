## Samasya

**Callback wali machine ko bina badle promise ke saath kaise use karein?**

```text
Input              Output
1 2                ok 7
10                 err 5
1 now sum 2 3 4
1 later fail 1 5
```

Machine `done(null, 7)` call karti hai, to promise 7 se fulfil hota hai. Doosri call mein pehla argument 5 hai, `null` nahi, isliye promise 5 se reject hota hai.

## Samasya samjho

- Counter sirf `this` deta hai; uska rate `bill` use karta hai.
- Lines ka order calls ka order hai, jawabon ka nahi.

> **Note:** error ke roop mein `0` bhi error hai.

## Hal tak pahuncho

### Example 1: counter 2 par bill

Counter 2 ka rate 6 hai. Naya function us counter ko `this` bana kar 3 aur 4 ke saath call hota hai. Wo machine ko usi `this`, numbers aur naye callback ke saath call karta hai. Machine `this.rate` padhti hai, `done(null, 42)` call karti hai, aur promise 42 se fulfil hota hai.

**Kyun ye example?** kho gaya `this` sirf isi tarah ki job ko todta hai.

### Brute force

Har machine ke har istemaal par uske aas paas `new Promise` likho. Chalta hai, par error check aur result rule dohraaye jaate hain aur jaldi alag ho jaate hain.

### Optimal

Normal function return karo, kyunki arrow ka apna `this` nahi hota. Uske andar `new Promise` banao aur `fn.call(this, ...args, callback)` call karo. Callback `(error, ...results)` leta hai, error `null` ya `undefined` na ho to reject karta hai, warna ek result ya poore array se resolve karta hai. Executor ke andar ka throw promise ko reject karta hai, aur sirf pehla settle chalta hai, to dono rules apne aap milte hain.

## Code likho

Input padho, `promisify` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `if (error)` likhna, jisse error code `0` success ban jaata hai.

**Wrapper ko call waisi hi rakhni chahiye, `this` tak.**
