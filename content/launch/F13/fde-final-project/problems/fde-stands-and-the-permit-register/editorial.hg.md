## Samasya

**Sheet ke stands ko master list ke records se jodo, aur jahan pakka na ho wahan poochho.**

```text
Input
1
{"export": "Stand;Place;Permit;Valid till;Cycles\n7;Lake gt.;CP-114;31/03/2027;24\n8;old mkt;CP-114;30/06/2027;12\n9;College canteen;CP-105;30/06/2027;10", "master": [{"id": "M1", "place": "Lake Gate", "permit": "CP-114", "allowed": 30}, {"id": "M2", "place": "Old Market", "permit": "CP-141", "allowed": 20}, {"id": "M3", "place": "Law College", "permit": "CP-150", "allowed": 25}]}

Output
{"ask": {"S-009": ["M3"]}, "pairs": {"S-007": "M1", "S-008": "M2"}, "unseen": ["M3"]}
```

Sample 1 mein stand 7 aur 8 dono par `CP-114` hai. Sirf stand 7 ke place ka ek word `M1` ke place se milta hai, isliye wahi pair hai. Stand 8 ko phir uske place se `M2` milta hai.

## Samasya samjho

- Akela permit kaafi nahi: use gawaah ke roop mein ek common word chahiye.
- Dono taraf theek ek partner, warna pair hi nahi.
- `ask` aur `unseen` bhi result hain: wo Meenal ki kaam ki list hai.

> **Note:** Meenal se ek baar poochho aur jawab likh lo. 5 sawaalon ki list ka jawab aata hai; 60 ki list ka nahi.

## Hal tak pahuncho

### Example 1: ek hi naam ke do gate

Do records ka naam Fort Gate hai, permit `CP-201` aur `CP-202`. `Fort gt` par `CP-202` wala stand pass 1 mein sirf doosre se fit hota hai. Ek aur stand `Fort Gate` par hai, bina permit: pass 2 mein sirf pehla record free hai, isliye ab ye pakka hai.

**Kyun ye example?** Isse dikhta hai ki passes sabse strong baat se kamzor ki taraf kyun jaate hain.

### Brute force

Har stand ke liye free records par chalo, aur jo akela fit ho uske liye saare stands par dobara chalo. Dono taraf 60 hon to ye tez hai, par doosri taraf ka check aasani se chhoot jaata hai.

### Optimal

Ek pass ke saare fit ki ek list banao aur usmein har stand aur har record gino. Jahan dono ginti 1 hain wahan pair banao, phir unhe hatao aur kamzor test ke saath agla pass karo. Har bache stand ke liye wo free records jama karo jinka permit ya koi word common hai, aur unhe permit, common words aur `id` se sort karo.

## Code likho

Input padho, `match_stands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s · m) hai aur extra space O(s · m) hai.

Aam galti: Kuch fit hote hi pair bana dena. Tab result rows ke kram par tika hota hai, aur do barabar stands mein se pehla kismat se record le jaata hai.

**Pehle saare fit dhoondho, aur sirf wahi pair karo jis par kisi aur ka daava na ho.**
