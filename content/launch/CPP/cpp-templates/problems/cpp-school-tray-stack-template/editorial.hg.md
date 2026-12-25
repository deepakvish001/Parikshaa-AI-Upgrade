## Samasya

**Kaunsa class template kisi bhi type ki cheezein aise rakhta hai ki sabse nayi pehle nikle?**

```text
Input         Output
9             sana
1 push ravi   35 40
1 push sana   2
2 push 40     sana
2 push 35     empty
1 look
2 dump
2 count
1 take
3 take
```

`sana` `ravi` ke baad aayi, to `look` aur `take` `sana` dikhate hain. Tray 2 ka dump copy se `35 40` print karta hai, to count `2` hi rehta hai. Tray 3 khaali hai.

## Samasya samjho

- Chaar trays ek saath hain, aur unme se do ka type same hai.
- `dump` poori tray copy karta hai, isliye copy independent honi chahiye.

> **Note:** class ko kabhi jaanna nahi padta ki `T` kya hai.

## Hal tak pahuncho

### Example 1: tray jo dobara bharti hai

`3` push karo, phir `8`. `top` `8` hai; pop karo to `top` `3`. `5` push karo: ab neeche `3` aur upar `5` hai, `howMany` `2` hai. Dump `5 3` print karta hai aur dono andar rehte hain.

**Kyun ye example?** nikalne ka order aane ke order ka ulta hai.

### Brute force

Har nayi cheez array ke aage rakho aur baaki sab ko ek jagah neeche khiskao. Push ki keemat tray mein rakhi cheezon jitni hai, kul milakar lagbhag bees lakh moves tak.

### Optimal

`vector<T>` apne peeche wale end par constant time mein jodta aur hatata hai. To `push` `push_back` call karta hai, `top` `back` deta hai aur `pop` `pop_back`. Vector normal member hai, isliye har tray ka apna hai, aur tray copy karne par wo bhi copy hota hai. Vector element tabhi banata hai jab push ho, jo bina default constructor wale type ke liye theek hai.

## Code likho

Ek `Tray` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) for push and pop, O(q) more for each dump hai aur extra space O(q) hai.

Aam galti: storage ko `static` banana, jisse same type ki saari trays ek hi dher share karti hain.

**Ek template, ek vector, aur sabse nayi cheez hamesha peeche.**
