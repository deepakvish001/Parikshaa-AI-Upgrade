## Samasya

**Har shuruaati gaon ke liye batao ki sabse jaldi kis minute tak sab gaon ko chetavni mil jaati hai.**

```text
Input   Output
4       7 8 12 12
1 1 2
1 5 3
```

Gaon 1 se do raaste hain, dono ko briefing ke baad 5 minute chahiye. Doosra runner minute 2 par nikalta hai, to aakhri gaon ko minute 7 par khabar milti hai.

## Samasya samjho

- Gaon har minute ek runner ko samjhata hai.
- Saare runners ek saath chalte rehte hain.
- Har gaon ko alag se start maana jaata hai.

> **Note:** Chetavni us gaon me wapas nahi jaati jahan se aayi thi.

## Hal tak pahuncho

### Example 1: alag lambai ke teen padosi

Ek gaon ki teen sides ko briefing ke baad 8, 7 aur 2 minute chahiye. Is order me wo 9, 9 aur 5 par khatam hoti hain, to time 9. Order 2, 7, 8 me 11 lagta hai.

**Kyun ye example?** Isse dikhta hai ki sabse slow side ko pehla runner milna chahiye.

### Brute force

Har start ke liye har gaon par har order aazmao. Zyada padosiyon wale gaon par ye namumkin hai.

### Optimal

Padosi ki value walk plus uski side ka time hai. Ghatte order me bhejna best hai: chhoti value ko badi se aage karne se kabhi faayda nahi hota. To gaon ka time `position + value` ka maximum hai. Ise neeche se upar nikaalo. Rerooting me har child ko parent ka time us child ke bina chahiye. Parent ki sorted list me hataye item se pehle wale apni jagah par rehte hain aur baad wale ek upar aate hain, to prefix maximum aur suffix maximum minus 1 lo. Walk jodo aur neeche bhejo. Sorting me kul O(n log n) lagta hai.

## Code likho

Input padho, `warningTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:landslide-warning-runners-from-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: padosi hatane ke baad suffix maximum se 1 na ghatana.

**Sorted line se ek item nikle to sirf peeche wale khisakte hain, aur sab ek hi kadam.**
