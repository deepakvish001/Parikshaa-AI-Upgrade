## Samasya

**List ki copy waise banao jaisi wo pehli call par thi, jabki naye records purane walon ko peeche dhakelte rehte hain.**

```text
Input
1
{"size": 2, "rows": [{"no": "R-81", "title": "Brass lamp"}, {"no": "R-12", "title": "Clay toy"}, {"no": "R-40", "title": "Iron lock"}], "arrivals": []}

Output
["R-81", "R-12", "R-40"]
```

Kuch naya nahi aata, isliye dono pages bina overlap ke ek ke baad ek aate hain.

## Samasya samjho

- Har naya record saare purane records ko ek jagah daayein khiskaata hai.
- Abhi ka `total` minus shuru ka `total` late records ki ginti hai, aur wo sab aage khade hain.
- Copy tab poori hai jab usmein pehle `total` jitne records hon.

> **Note:** Achhi APIs cursor ya ek pakka snapshot deti hain. Sirf offset ho to poocho ki records hataaye bhi jaate hain kya: tab rows ulti taraf khisakti hain, aur kuch kabhi dikhti hi nahi.

## Hal tak pahuncho

### Example 1: 5 records, 2 ke pages, aur pehli call ke baad 3 naye records

Pehli call do records deti hai, total 5. Ab 3 late records aage hain, total 8 hai, aur hamara agla record jagah 3 + 2 = 5 par hai. Jagah 2 se aage padhne par pehle late record number 3 dikhta hai, phir hamara pehla record dobara.

**Kyun ye example?** Ek page se zyada naye records aate hain, isliye agla page aise record se shuru hota hai jo hamare liye naya hai, phir bhi galat hai.

### Brute force

List ko ek hi pal mein likh lena sahi hota. Server use page dar page hi deta hai, aur har page ka pal alag hai.

### Optimal

Pehla `total` yaad rakho. Har row ki jagah mein se late records ki ginti ghatao to purani list mein uski jagah milti hai. Wo tumhare paas ke records ki ginti ke barabar ho to use lo. Phir agle chhoote record ki jagah se maango.

## Code likho

Input padho, `as_it_stood` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + a) per case, a late records seen hai aur extra space O(n) hai.

Aam galti: Sirf wo numbers hataana jo pehle se paas hain. Dohraav hat jaata hai, par baad ke page par mila late record bhi tumhare liye naya hi hota hai.

**Jab list ka aage ka hissa khisakta ho, to uske ant se gino.**
