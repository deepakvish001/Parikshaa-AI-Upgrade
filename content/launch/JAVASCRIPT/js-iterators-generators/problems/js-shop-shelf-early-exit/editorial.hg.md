## Samasya

**Haath se aisa iterator kaise likhein jise pata chale ki padhne wala jaldi ruk gaya?**

```text
Input     Output
3 3       open
5 7 9     stopped 2
take 2    got 2 12
all       open
first 1   finished 3
          got 3 21
          open
          stopped 1
          got 1 5
```

Loop 5 aur 7 ke baad break karta hai, isliye `stopped 2` log hota hai. Spread teeno padhta hai aur phir done paata hai, to `finished 3`. Ek naam sirf 5 leta hai.

## Samasya samjho

- Language `return` tabhi call karti hai jab iterator ne done nahi kaha.
- Destructuring har naam ke liye theek ek baar maangti hai, ek baar bhi zyada nahi.
- Ek shelf ke do iterators kuch share nahi karte.

> **Note:** haath se band iterator par bhi `return` call ho sakta hai, tab wo chup rahe.

## Hal tak pahuncho

### Example 1: items jitne naam

Shelf 2 aur 3, aur `const [a, b] = shelf`. Language shelf kholti hai, do baar maangti hai aur 2 aur 3 paati hai. Teesra `next` hota hi nahi, to iterator ko pata nahi ki shelf khaali hai. Wo done nahi hai, isliye `return` call hota hai aur `stopped 2` log hota hai.

**Kyun ye example?** yahi do items spread ke saath `finished 2` par khatam hote hain.

### Brute force

Har iterator ke liye items copy karo aur `shift` se aage se nikalo. Sahi hai, par har `shift` poori array ko khiska sakta hai, jo bekaar kaam hai.

### Optimal

`[Symbol.iterator]()` ek factory hai. Har call apna `at` aur `closed` banati hai, `open` log karti hai aur `next` aur `return` wala object lautati hai. `next` tab tak item deta hai jab tak iterator khula hai aur item bacha hai; warna use ek baar band karke `finished` log karta hai. `return` ek baar band karke `stopped` log karta hai. Generator se kaam nahi chalega: jo shuru hi nahi hua wo band hone par koi code nahi chalata.

## Code likho

Input padho, `openShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(1) hai.

Aam galti: position ko `[Symbol.iterator]` ke bahar rakhna, phir readers ek doosre ko bigaadte hain.

**Iterator ke paas kuch pakda hua ho to use `return` do.**
