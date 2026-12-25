## Samasya

**`n` lighthouses ko raaton ke alag non-empty sets do, har raat zyada se zyada `k` lamp, sabse kam raaton me.**

```text
Input   Output
1       3
5 3     1 1
        1 2
        1 3
        2 1 2
        2 3 1
```

2 raaton me sirf 3 codes hain, to 5 lighthouses ko 3 raatein chahiye. Teen akeli raatein aur do jode 7 lamp lete hain, aur kisi raat par 3 se zyada nahi.

## Samasya samjho

- Code ek set hai, to raaton ka order matter nahi karta.
- Limit `k` har raat par hai, har lighthouse par nahi.
- Sirf `m` sabse chhota hona chahiye; codes aazad hain.

> **Note:** Codes ka same lambai wale binary number hona zaroori nahi.

## Hal tak pahuncho

### Example 1: tel ki wajah se lambi calendar

`n = 6`, `k = 2` lo. Teen raatein 6 lamp deti hain, par 3 akele codes aur 3 jode ko 9 chahiye. Chaar raatein 8 lamp deti hain, aur 4 akele codes aur 2 jode ko theek 8 chahiye. Jode {1,2} aur {3,4} hone chahiye.

**Kyun ye example?** Jawab bits ki ginti se bada hai, aur aakhri codes overlap nahi kar sakte.

### Brute force

`m = 1, 2, ...` aazmao aur backtracking se sets chuno. Ye karib 8 lighthouses tak hi chalta hai.

### Optimal

Sabse saste `n` codes size 1 ke saare sets hain, phir size 2 ke, aur aage; unka total size `m·k` se zyada nahi hona chahiye, isse sabse chhota `m` milta hai. Poore size har raat par barabar load dete hain. Aakhri size `w` ke liye un codes ki poori classes lo jo ek doosre ke cyclic shift hain, aur `w` lagataar raaton ke blocks se khatam karo, har block pichhle ke khatam hone se shuru, aur jab blocks shuruaat par lautein to ek kadam extra. Tab loads me zyada se zyada 1 ka farak hota hai, to sabse bada average ka ceiling hai, jo `k` se zyada nahi.

## Code likho

Input padho, `nightSignals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-codes-limited-lamp-fuel-run]]

Time complexity O(n·w²), w is the largest code length hai aur extra space O(n·w) hai.

Aam galti: aakhri size ke codes dictionary order me lena, jisse raat 1 par load zyada ho jata hai.

**Pehle gin kar bound nikaalo, phir load barabar baant kar use paao.**
