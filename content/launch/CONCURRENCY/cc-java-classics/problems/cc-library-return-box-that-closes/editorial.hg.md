## Samasya

**Aisa chhota box kaise banao jo full ya khaali hone par threads ko roke, aur band bhi ho sake?**

```text
Input   Output
1 4     waits | 0
T       got 7, in 7 | 0
P 7     in 8 | 1
P 8     waits | 1
P 9     closed, no 9 | 1
```

`take` pehle aata hai aur so jaata hai. `put(7)` use jagata hai, to dono ek hi line par khatam. Kitaab 8 andar rehti hai, aur `put(9)` tab tak sota hai jab tak band hone par use `false` na mile.

## Samasya samjho

- Sone ke do kaaran: `put` ke liye full, `take` ke liye khaali.
- Jaagne ka ek aur kaaran: box band ho gaya.
- Band box nayi kitaab nahi leta, purani rakhta hai.

> **Note:** jaagne ka matlab sirf "dobara dekho" hai.

## Hal tak pahuncho

### Example 1: do sone wale, ek kitaab

Box khaali hai. Librarians A aur B `take` call karke so jaate hain. Reader kitaab 3 daalta hai aur `notifyAll` karta hai, to dono jaagte hain. A ko monitor milta hai, kitaab dikhti hai, le leta hai. Phir B ko monitor milta hai, box phir khaali, aur test `while` hai to wo dobara so jaata hai. `if` hota to B khaali deque se leta.

**Kyun ye example?** isse dikhta hai ki har jaagne ke baad condition dobara kyun dekhte hain.

### Brute force

Jagah hone tak loop mein `size()` check karo. Numbers sahi aate hain par processor poora time busy rehta hai, aur lock ke bina do threads ek hi jagah le sakte hain.

### Optimal

`ArrayDeque` rakho. Saare methods `synchronized`. `put` jab tak box khula aur full hai loop karta hai, band ho to `false`, warna add. `take` khula aur khaali hone tak loop karta hai, khaali ho to `-1`, warna sabse purani nikalta hai. Har change, band karna bhi, `notifyAll()` karta hai.

## Code likho

Ek `ReturnBox` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(cap) hai.

Aam galti: `close` mein `notify()`, jo ek sone wale ko jagata hai aur baaki hamesha sote rehte hain.

**Loop mein sona, aur kuch bhi badle to sabko batana.**
