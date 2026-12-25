## Samasya

**String ko dobara likho, 3 ya zyada same letters ke har block ko letter aur lambai se badal kar.**

```text
Input        Output
dddhttttaa   d3ht4aa
```

`dddhttttaa` ke blocks ddd, h, tttt aur aa hain. Ye d3, h, t4 aur aa likhe jaate hain, yaani d3ht4aa.

## Samasya samjho

- Block sirf lagataar same letters se banta hai.
- Number block ki lambai hai, aur usme kai digits ho sakte hain.
- 1 ya 2 letters wale blocks waise hi rehte hain.

> **Note:** Wahi letter baad me phir aa sakta hai. Wo naya block hai aur uski apni ginti hai.

## Hal tak pahuncho

### Example 1: ek lambe block ke baad ek jodi

`kkkkkrr` lo. Pehla block 0 se shuru hokar 5 se pehle khatam hota hai, to 5 letters, aur k5 likha jaata hai. Doosra block rr hai, 2 letters, to rr hi rehta hai. Jawab k5rr.

**Kyun ye example?** Saat letters me rule ke dono pehlu dikh jaate hain.

### Brute force

Pattern search teen ya zyada same letters ka har hissa dhoond kar badal sakta hai. Ye chhota hai, par ye walk tumhe khud bhi aana chahiye.

### Optimal

`i` ko block ke start par rakho. Jab tak `s[j]`, `s[i]` ke barabar hai `j` aage badhao. Ab lambai `j - i` hai. Likha hua roop list ya string builder me jodo, aur `i = j` karo. Do loops hain, par `j` sirf aage badhta hai, to kul kaam O(n) hai. Tukde jama karke aakhir me join karo; string me baar baar jodna kuch languages me O(n^2) ho sakta hai.

## Code likho

Input padho, `writeShort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tabla-practice-short-notes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: block tabhi likhna jab letter badle, aur is tarah aakhri block kho dena.

**Sirf aage badhne wale do pointers har letter ek baar dekhte hain.**
