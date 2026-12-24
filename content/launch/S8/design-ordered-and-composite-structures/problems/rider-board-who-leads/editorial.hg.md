## Samasya

**Points board rakho aur har badlav ke baad leader batao.**

```text
Input     Output
6         7
A 7 50    7
A 3 50    3
A 7 -10   3
A 7 10    7
L 3       0
L 7
```

Pehli barabari me 7 aage hai kyunki 50 pehle mila. Penalty se lead 3 ko jaati hai, aur 7 jab wapas 50 par aata hai to uska total 3 se naya hai.

## Samasya samjho

- Total badalne par uski umar bhi nayi ho jaati hai.
- Total negative ho sakta hai, aur negative bhi leader ban sakta hai.
- Leave karne par total poori tarah bhool jaata hai.

> **Note:** Ek max variable kaafi nahi: leader ke points ghat sakte hain, tab doosra jaldi dhoondhna padta hai.

## Hal tak pahuncho

### Example 1: do riders aur ek penalty

Rider 4 ko 30, rider 6 ko 30: leader 4. Rider 4 ke 5 kate, to 6 aage, 30 ke saath. Rider 4 ko 5 wapas mile: dono 30, par 6 ke paas der se hai, to 6 hi leader.

**Kyun ye example?** Wahi totals ab doosra leader dete hain, yani umar bhi key ka hissa hai.

### Brute force

Totals ka map rakho aur har operation ke baad saare riders khojo. Hazaaron riders par ye arbon steps hain.

### Optimal

Riders ko (bada total, purana badlav) se kram do. Tree set me purani key hata kar nayi daalo. Heap me har nayi state push karo aur top ko tab tak pop karo jab tak wo rider ke latest badlav number se na mile.

## Code likho

Ek `RiderBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-board-who-leads-run]]

Time complexity O(log q) for each operation on average hai aur extra space O(q) hai.

Aam galti: heap entry par sirf isliye bharosa karna ki rider board par hai; tab purana bada total leader bana rehta hai.

**Badalte best ke liye saare daavedar kram me rakho aur purane fenk do.**
