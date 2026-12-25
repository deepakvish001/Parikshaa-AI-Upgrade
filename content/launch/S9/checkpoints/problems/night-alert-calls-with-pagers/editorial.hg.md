## Samasya

**Zyada se zyada k pager messages ke saath wo sabse jaldi minute nikaalo jab tak sab staff ko pata ho.**

```text
Input       Output
6 1         2
1 1 1 2 2
```

Ek pager se member 2 ko page karte hain. Tab officer ke do juniors bachte hain aur member 2 ke bhi do, to dono minute 2 par khatam. Minute 1 tak har koi ek hi phone kar sakta tha.

## Samasya samjho

- `p[i]` wo senior hai jo member `i` ko phone kar sakta hai.
- Ek member ek minute me ek phone karta hai.
- Paged member ko minute 0 par pata hota hai aur wo tabhi se phone kar sakta hai.

> **Note:** Agar T chalta hai, to har bada minute bhi chalta hai.

## Hal tak pahuncho

### Example 1: ek senior aur teen juniors

Ek senior lo jiske teen juniors ko minute 1, 3 aur 3 tak pata hona chahiye. Teeno ko phone ho sakta hai: minute 1, 2 aur 3. Senior ko turant shuru karna hoga, to uska apna sabse der minute 0 hai. Deadlines 0, 3, 3 hon to pehle ko pager, baaki do rakhe jaate hain aur senior ko minute 1 tak pata chalna kaafi hai.

**Kyun ye example?** Isse dikhta hai ki juniors ki deadlines se senior ki deadline kaise banti hai.

### Brute force

Paged members ka har set try karke simulate karo. 100000 members me sets kisi bhi computer ke bas ke bahar hain.

### Optimal

T fix karke kam se kam pagers gino. Members ko n se 1 tak dekho. Bina junior wale ko minute T tak pata hona chahiye. Warna juniors ke der wale minute sort karo. j-th phone wale ko kam se kam j minute chahiye, to kram se lo aur tabhi rakho jab minute ab tak rakhe hue se bada ho. Baaki page hote hain. Yahan ek extra pager kabhi faayda nahi deta, kyunki wo sirf is member ki deadline khiskaata, aur member ko hi page karne se wo poori tarah ho jaata hai. To sabse zyada juniors rakho, aur unme sabse bade minute wale chuno, isse deadline sabse der wali banti hai. T par 0 se n - 1 tak binary search karo.

## Code likho

Input padho, `alertTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-alert-calls-with-pagers-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: senior ki deadline sirf pehle phone wale junior se nikaalna. j-th junior j minute rukta hai, to har rakha hua junior senior ko baandhta hai.

**Pehle limited cheez sabse kam kharch karo, phir parent ko jitni ho sake utni jagah do.**
