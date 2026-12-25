## Samasya

**Junction 1 se T minute ke wo walks gino jo kisi andhere junction par uske andhere minute me kabhi nahi hote.**

```text
Input     Output
3 5 3 4   2
1 2
2 1
2 3
3 1
1 1
1 1
2 2
3 1
```

Sample 1 me teen minute tak sirf walk 1, 2, 1, 2 bachta hai, aur junction 2 se do roads hain, to 2 routes.

## Samasya samjho

- Junctions sirf diye gaye minutes me andhere hain, to raat ka zyaadatar hissa aam hai.
- Minute t ka andhera pal un walks ko hata deta hai jo t roads ke baad wahan hain.
- T itna bada hai ki minute dar minute nahi chal sakte.

> **Note:** n counts ki row road matrix se ek guna me ek minute aage badhti hai, aur matrix powers ko row par ek ek karke laga sakte hain.

## Hal tak pahuncho

### Example 1: lambi raat ke beech ek junction andhera

Do junctions, chaaron roads, T = 3, aur junction 2 minute 2 par andhera. Minute 1 ke baad counts (1, 1). Minute 2 ke baad (2, 2), aur junction 2 saaf: (2, 0). Minute 3 ke baad (2, 2), to 8 ki jagah 4 routes.

**Kyun ye example?** Ye dikhata hai ki safai sirf us minute row par hoti hai, aur junction baad me phir use hota hai.

### Brute force

Counts ko minute dar minute aage badhao. Kharch T guna m hai, T = 10^18 par namumkin.

### Optimal

Andhere palon ko time se sort karo. M, M², M⁴, ..., M^(2^59) ek baar nikalo, lagbhag 60·n³ kaam. Counts ki row rakho. Pichhle andhere minute se agle tak jaane ke liye gap lo aur uske set bits wali powers se row ko guna karo; row guna matrix sirf n² hai. Phir andhera junction 0 karo. Ek hi time wale kai pairs ka gap bas 0 hai. Aakhri pair ke baad T tak kudo aur row jod do.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-patrol-routes-dark-junct-run]]

Time complexity O(n³ log T + k · n² log T) hai aur extra space O(n² log T) hai.

Aam galti: har gap ke liye matrix ko shuru se power karna, jo har bit par n³ hai aur lagbhag n guna slow.

**Powers ek baar banao aur unme se sirf ek row guzaro.**
