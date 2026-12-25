## Samasya

**Har crate ke liye batao ki sabse-bhaari-pehle wali aadat kitne jars pack karti hai aur kitni jagah khaali rehti hai.**

```text
Input   Output
10      3 0
1 7     2 1
1 5     1 1
1 5     2 1
1 3
1 2
3 14
3 11
3 4
2 5
3 11
```

Jars 7, 5, 5, 3, 2 aur capacity 11 par packer 7 leti hai, 5 ab fit nahi hota, 3 leti hai aur 1 unit khaali chhod kar rukti hai.

## Samasya samjho

- Sawaalon ke beech shelf badalti hai, par sawaal khud kuch nahi hatata.
- Jar tabhi uthta hai jab us waqt fit ho, to bhaari jars chhootne ke baad halke uth sakte hain.
- Capacity ke liye 64-bit numbers chahiye.

> **Note:** Barabar jars ek jaise hain, to sirf har weight ki ginti maayne rakhti hai.

## Hal tak pahuncho

### Example 1: ek lamba hissa, phir ek jump

Jars 9, 8, 8, 2 aur capacity 20. Sabse bhaari fit weight 9 hai. 9 aur 8 milkar 17, agla 8 fit nahi hota. Ab sirf 3 khaali hai, to search 3 tak ke weights me hoti hai aur 2 uthta hai. Teen jars jaate hain aur 1 khaali.

**Kyun ye example?** Isme ek hissa barabar weights ke beech me katta hai, aur doosri search bahut chhoti jagah ke saath hoti hai.

### Brute force

Har sawaal par shelf sort karke upar se neeche chalo. 100000 events par ye arbon steps hain.

### Optimal

Fit hone wale weights me packer sabse bhaari se neeche ek lagataar hissa leti hai jab tak total capacity paar na ho. Ginti aur sum ke Fenwick trees ek hi descent me batate hain ki hissa kahan khatam hota hai, aur border weight ke kitne jars bachte hain. Hisse me aisa jar hai jo baad me aane wale har jar se bhaari hai, to bachi jagah pehle ke aadhe se kam hoti hai. Kisi bhi crate ke liye karib 34 jumps kaafi hain.

## Code likho

Input padho, `packCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-crate-heaviest-jar-first-run]]

Time complexity O(q · log² w) hai aur extra space O(w) hai.

Aam galti: Pehle hisse ke baad ruk jaana, ya har step me ek hi weight lena, jo saare weights alag hon to bahut slow hai.

**Agar har jump bachi hui budget aadhi karta hai, to greedy ko seedha jumps me simulate karo.**
