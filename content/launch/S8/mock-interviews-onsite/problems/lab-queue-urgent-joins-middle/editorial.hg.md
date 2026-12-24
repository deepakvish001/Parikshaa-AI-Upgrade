## Samasya

**Line chalao aur har S par batao kaun serve hua.**

```text
Input   Output
8       1 2 9 3
J 1
J 2
J 3
U 9
S
S
S
S
```

Patient 1, 2 aur 3 ke judne ke baad urgent patient 9 pehle do ke peeche jaata hai. Phir chaar serve 1, 2, 9, 3 dete hain.

## Samasya samjho

- `J x` peeche jodta hai, `U x` beech me, `S` aage se nikalta hai.
- `len` log wait kar rahe hon to urgent patient ke aage `(len + 1) / 2` log hote hain.
- Khaali line par `S` ka bhi jawab hai, `-1`.

> **Note:** Length odd ho to extra insaan urgent patient ke aage hi rehta hai.

## Hal tak pahuncho

### Example 1: do urgent patients lagataar

Line 10, 20, 30, 40, 50 se shuru karo. Paanch log hain, to urgent 60, 30 ke peeche jaata hai. Ab chhe log hain, to urgent 70 bhi pehle teen ke peeche jaata hai, 60 se aage: 10, 20, 30, 70, 60, 40, 50.

**Kyun ye example?** Isse dikhta hai ki middle har event ke baad khisakta hai, to use sambhaal kar rakhna hai, dobara dhoondhna nahi.

### Brute force

Ek list rakho aur middle index par insert karo. Har insert aadhi line khiskata hai, aur linked list ko middle tak chalna padta hai. 100000 events me worst case me ye billions of steps ban jaata hai.

### Optimal

Tum sirf aage, peeche aur beech ko chhoote ho. Line ko do deques me baanto aur aage wale ko peeche wale ke barabar ya ek bada rakho. Urgent patient aage wale deque ke end me jaata hai, normal patient peeche wale ke end me, aur serve aage wale ke start se hota hai. Phir sizes theek karne ke liye zyada se zyada ek patient shift karo.

## Code likho

Input padho, `serveTokens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lab-queue-urgent-joins-middle-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: sirf urgent event ke baad balance karna. Serve aur join se bhi middle badalta hai.

**Beech me jaldi pahunchna ho to line ko do balanced halves me rakho.**
