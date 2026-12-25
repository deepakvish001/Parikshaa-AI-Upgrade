## Samasya

**Kai bachche ek saath kaise chadhein, aur har ek sahi round mein line likhe?**

```text
Input    Output
2 2      asha steps in
asha 1   ravi steps in
ravi 0   doors shut
         horn 1
         asha bag 1
         ravi seated
         horn 2
         asha seated
```

Dono calls program ke `doors shut` likhne se pehle `steps in` likhti hain. Asha apne `await` par ruk jaati hai; Ravi ke paas bag nahi, wo turant return karta hai. Pehle round mein horn bajta hai, Asha bag line likhti hai aur Ravi ki string likhi jaati hai.

## Samasya samjho

- Pehli line call hi likhti hai: usse pehle kuch await nahi ho sakta.
- Ek `await null` ek round hai; bag line apne round ke baad hi aati hai.

> **Note:** string return karne ke liye `await` nahi chahiye; ek extra `await` poora round kha jaata hai.

## Hal tak pahuncho

### Example 1: do bachche aur koi horn nahi

`kabir` ke paas 1 bag aur `tara` ke paas 2 lo. Calls dono `steps in` lines likhti hain aur dono `await null` par ruk jaate hain. Doors band hone ke baad Kabir bag 1 likhkar return karta hai. Tara bag 1 likhkar phir rukti hai. Phir Kabir ki string likhi jaati hai, phir Tara bag 2 likhkar return karti hai, aur uski string sabse ant mein aati hai.

**Kyun ye example?** isme dikhta hai ki dono functions har `await` par baari badalte hain.

### Brute force

Ek bachche ki saari lines bina ruke likhna sabse seedha code hai, par tab lines calls ke dauraan hi bachcha-bachcha aati hain, `doors shut` se bhi pehle. Ye saath chadhna nahi hua.

### Optimal

`async` function turant shuru hota hai. Pehli line likho, phir bags par loop chalao aur har line se pehle `await null` karo. Har `await` function ka baaki hissa microtask queue ke peeche daal deta hai, isliye bachche aur horn baari lete hain. Seedha `return` promise ko turant resolve karta hai, aur program ka `then` ek baari baad string likhta hai.

## Code likho

Input padho, `boardBus` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total bags) hai aur extra space O(n) hai.

Aam galti: `await` se pehle line likh dena; phir pehla bag call ke dauraan hi aa jaata hai.

**Pehle await tak async code saada code hi hai.**
