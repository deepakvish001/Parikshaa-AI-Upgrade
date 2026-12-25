## Samasya

**Sites ke wo pairs gino jo kam se kam `a[i] + a[j]` beads tak same padhte hain.**

```text
Input         Output
6             2
aabaab
2 1 1 1 1 3
```

Sites 1 aur 4 me `aab` same hai aur 3 chahiye. Sites 2 aur 5 me `ab` same hai aur 2 chahiye. Baaki pairs me bahut kam same hai, to jawab 2 hai.

## Samasya samjho

- Har probe ki length kam se kam 1 hai, to pair ko kam se kam 2 common beads chahiye.
- Common stretch strand ke andar hi khatam hona chahiye.
- Pair ki dono lengths gini jaati hain, to kisi site ki apni koi fixed zaroorat nahi.

> **Note:** Jawab 5 billion ke paas ja sakta hai, to use 64 bits chahiye.

## Hal tak pahuncho

### Example 1: teen sites jo do nodes par milti hain

`zzzz` lo, lengths 1, 1, 2, 1. Suffixes ek lamba path banate hain. Depth 3 ke node par site 2, site 1 se milti hai: `1 + 1`, 3 se zyada nahi, to wo bond karti hain. Depth 2 par length 2 wali site 3, 0 tak ki stored lengths poochti hai aur koi nahi milti. Depth 1 par kuch bond nahi kar sakta.

**Kyun ye example?** Isse dikhta hai ki sirf milne wale node ki depth se tulna hoti hai.

### Brute force

Saare pairs compare karo. 100000 sites me ye karib 5 billion pairs hain.

### Optimal

Suffix tree me do sites us node par milti hain jiski depth `d` unki common length hai. Har node par sabse bade child ki lengths Fenwick tree me rakho. Har doosre child ki har site `x` ke liye poocho ki kitni stored lengths `d - a[x]` se zyada nahi hain, aur tabhi child ko daalo. Koi site dobara tabhi daali jaati hai jab uska group kam se kam double ho, to `O(n log n)` operations hain. Ek-ek heavy path par upar jao, bina recursion ke.

## Code likho

Input padho, `bondingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:probe-sites-that-bond-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: child ki baaki sites ke poochne se pehle hi site ko daal dena. Wo sites pehle hi gehre node par mil chuki hain.

**Jab condition ko dono partners chahiye, to use us node par gino jahan wo milte hain.**
