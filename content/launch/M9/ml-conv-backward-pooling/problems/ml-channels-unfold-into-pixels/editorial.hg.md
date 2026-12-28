## Samasya

**Wo step theek karo jo channels ke groups ko pixels ke blocks banata hai, aur wo step bhi jo wapas jaata hai.**

```text
Input            Output
1                1 2 1 4
up 1 2 1 2 1 2   1 3 2 4
1 2              5 7 6 8
3 4
5 6
7 8
```

Rang 0 ko channels 0 aur 1 lene chahiye. Starter channels 0 aur 2 leta hai aur 1 3 2 4 ki jagah 1 5 2 6 print karta hai.

## Samasya samjho

- `up` `C · rh · rw` channels ko badi pictures ke `C` channels banata hai.
- `down` theek ulta raasta hai aur har number bachata hai.
- Rows aur columns ke apne apne factors hain.

> **Note:** Jaakar wapas aana sirf itna dikhata hai ki do functions ek doosre ko ulta karte hain. Beech ke order ke baare mein wo kuch nahi kehta, isliye har raaste ko haath se nikale numbers se jaancho.

## Hal tak pahuncho

### Example 1: ek pixel, do rang

Aath channels mein ek pixel par 0 se 7 hain, aur `rh = rw = 2`. Rang 0 ko rows 0 1 aur 2 3 banna hai, rang 1 ko rows 4 5 aur 6 7. Starter rang 0 ko rows 0 2 aur 4 6 deta hai.

**Kyun ye example?** Har number apna hi channel number hai, isliye galat order turant dikh jaata hai.

### Brute force

Rule se ek ek number copy karo. Ye sahi hai aur achha test hai, par saare pixels par dheema Python loop hai.

### Optimal

Rule mein rang sabse dheere ginta hai, phir `i`, phir `j`. Reshape sabse dheeme hisse ko pehle rakhta hai, isliye channel axis ko (C, rh, rw) mein todna hai. Phir transpose se `rh` ko `H` ke peeche aur `rw` ko `W` ke peeche rakho, aur jodo. Wapasi mein rows (H, rh) mein aur columns (W, rw) mein tootte hain, aur axes C, rh, rw, H, W ke order mein aate hain.

## Code likho

Input padho, `to_pixels` ya `to_channels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N · C · rh · rw · H · W) hai aur extra space O(N · C · rh · rw · H · W) hai.

Aam galti: (rh, rw, C) mein todna. Shape baith jaata hai aur ek rang sahi dikhta hai, isliye koi chetavni nahi milti.

**Jo reshape baith jaye wo zaroori nahi ki sahi ho: batao ki kaunsa hissa sabse tez ginta hai.**
