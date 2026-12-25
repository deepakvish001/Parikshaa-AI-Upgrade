## Samasya

**Circle par saare doors ke pairs ki chhoti-raaste wali dooriyon me se k-wi sabse chhoti batao.**

```text
Input       Output
4 20 3      6
1 18 4 11
```

L = 20 aur doors 1, 4, 11, 18 ke saath sorted walks 3, 3, 6, 7, 7, 10 hain. Teesri 6 hai.

## Samasya samjho

- Har pair ke do raaste hain; sirf chhota ginta hai, to koi walk L/2 se badi nahi.
- Har pair list me ek baar hai, barabar walks wale bhi.
- Pairs 3.2 · 10^9 tak ho sakte hain, jo 32-bit int me nahi aate.

> **Note:** Binary search kabhi D = L/2 ko khud test nahi karta: wo use tabhi lautata hai jab har chhota D fail ho.

## Hal tak pahuncho

### Example 1: aisa corridor jahan ek pair end paar karta hai

L = 12, doors 0, 3, 11. Walks 3, 1 aur 4 hain. 3 ke andar pairs ginne ke liye doors do baar: 0 3 11 12 15 23. 0 se 3 milta hai, 3 se kuch nahi, 11 se 12. Yaani 2 pairs.

**Kyun ye example?** 11 aur 0 wala pair isliye milta hai kyunki doors L jodkar dobara likhe gaye hain.

### Brute force

Saare pairs ki list banao aur sort karo. 80000 students se 3 billion se zyada pairs bante hain.

### Optimal

D badhne par D ke andar wale pairs badhte hi hain, to kam se kam k pairs wala sabse chhota D binary search karo. L/2 se chhote D par pair apne zyada se zyada ek sire se aage D ke andar ho sakta hai, to sirf aage gino. Doubled sorted list me ek pointer chalta hai.

## Code likho

Input padho, `kthWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-hostel-kth-shortest-walk-run]]

Time complexity O(n log L) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki paas wale doors sirf agle aadhe students hain.

**Bahut saare numbers me k-wa chahiye to gino ki kitne D tak hain.**
