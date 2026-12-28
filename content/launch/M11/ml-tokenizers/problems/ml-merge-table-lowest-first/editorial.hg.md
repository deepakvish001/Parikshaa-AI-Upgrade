## Samasya

**Joins ki table se har word kaato, aur hamesha wo sabse upar wali row chalao jo word mein abhi fit hoti hai.**

```text
Input           Output
1               10 256
3 3             400 20
20 30 900       30 40
10 20 400
900 40 256
4 10 20 30 40
3 10 20 20
2 30 40
```

`10 20 30 40` mein row 0, 20 aur 30 ko jod deti hai, isse pehle ki row 1 us 20 ko le, aur phir row 2 se `10 256` banta hai.

## Samasya samjho

- Rank row ki jagah hai, `made` ka size kabhi nahi.
- Ek join apne pair ki saari jagah badalta hai.
- Jawab ka token aisa saada symbol bhi ho sakta hai jise kisi ne nahi joda.

> **Note:** Asli tables training se aati hain, isliye row ke hisse hamesha uske upar ban chuke hote hain. Tumhara code tab bhi chalna chahiye jab aisa na ho.

## Hal tak pahuncho

### Example 1: upar wali row jise rukna padta hai

Table: row 0 hai `500 3 600`, row 1 hai `1 2 500`. Word hai `1 2 3`. Row 0 abhi fit nahi. Row 1 se `500 3` banta hai. Ab row 0 fit hoti hai aur `600` deti hai. Upar se neeche ek hi chakkar `500 3` par ruk jaata.

**Kyun ye example?** Isse dikhta hai ki har join ke baad poori table se dobara kyon poochna padta hai.

### Brute force

Har word ke har step ke liye table upar se padho. 3,000 rows aur 3,000 words par ye millions of row checks hain, har ek poore word par.

### Optimal

Dictionary sawaal ko ulta kar deti hai: word ke har pair se poocho ki uska rank hai ya nahi. Sabse chhota rank agla join hai. Lambai L ke word mein zyada se zyada L − 1 joins hain, yaani kareeb L² baar dekhna, aur words chhote hote hain. Ek jaise words ek hi baar kaate aur yaad rakhe jaate hain, asli text mein isse zyada tar kaam bach jaata hai.

## Code likho

Input padho, `encode_words` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + D·L^2), D the number of different words hai aur extra space O(m + S) hai.

Aam galti: Baayein se daayein jaate hue jo pehle fit ho use jod dena. Kram table ka hai, word ka nahi.

**Pehle kaun jayega ye table tay karti hai, aur har join ke baad usse phir poochna hai.**
