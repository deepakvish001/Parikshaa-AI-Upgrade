## Samasya

**Wo patterns gino jo ek jagah calm aur doosri jagah stressed hain.**

```text
Input       Output
5 3         2
ababa
1 1 2 3 1
```

`ab` ke strains 2 aur 5 hain, aur `ba` ke 3 aur 4, to limit 3 ke saath dono ke dono verdict hain. Aur koi pattern aisa nahi hai.

## Samasya samjho

- Verdict occurrence ka hota hai, pattern ka nahi.
- Strain kabhi negative nahi hota, isliye occurrence lambi karne se wo dobara calm nahi hoti.
- Jo pattern ek hi baar aata hai wo kabhi nahi gina jaata.

> **Note:** Jawab `n * n / 2` ke paas ja sakta hai, to use 64 bits chahiye, aur chalte strain ko bhi.

## Hal tak pahuncho

### Example 1: beech me ek stressed layer

`xxx` lo, strains 1, 9, 1 aur limit 2. Teen ends par sabse lambi calm lengths 1, 0, 1 hain. `x` ke liye sabse chhoti 0 aur sabse badi 1 hai. Length 1, 0 se badi hai aur 1 se badi nahi, to `x` gina jaata hai. `xx` ke ends 0 aur 1 dete hain, aur length 2 dono se badi hai: hamesha stressed.

**Kyun ye example?** `x` ki pehli aur aakhri jagah dono calm hain. Doosra verdict sirf beech wali jagah dikhati hai.

### Brute force

Har substring lo aur uski saari jagah check karo. 100000 layers me karib 5 billion substrings hain.

### Optimal

Ek end fix karo. Wahan khatam hone wali occurrences ek length tak calm hain, `calm[end]`, jo two pointers se milti hai. Length `l` ke pattern ke dono verdict tab hain jab `l` uske ends ki sabse chhoti `calm` se badi ho aur sabse badi se badi na ho. Automaton ke ek state ke saare patterns ke ends same hain, to har state ko bas ye do values chahiye. Wo link tree se upar aati hain. Phir state ki us range wali lengths gino.

## Code likho

Input padho, `twoFaced` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calm-and-stressed-crystal-patt-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: state ka sirf sabse lamba pattern check karna. Usi state ke chhote patterns wahan calm ho sakte hain jahan sabse lamba stressed hai.

**Verdict ko har end par ek length ki had bana do, baaki kaam link tree karta hai.**
