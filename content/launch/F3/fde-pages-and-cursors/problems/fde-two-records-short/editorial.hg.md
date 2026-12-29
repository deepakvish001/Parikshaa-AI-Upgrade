## Samasya

**Kam sawaalon mein wo records batao jo museum ke paas hain aur copy mein nahi.**

```text
Input
2
{"top": 20, "museum": [2, 3, 9, 14], "closed": [], "copy": [{"no": 2, "title": "Bronze bell"}, {"no": 3, "title": "Oil lamp"}, {"no": 14, "title": "Small bull"}]}
{"top": 20, "museum": [5, 6], "closed": [], "copy": [{"no": 6, "title": "Oil lamp"}, {"no": 5, "title": "Water pot"}]}

Output
{"closed": [], "lost": [9]}
{"closed": [], "lost": []}
```

Case 1 mein ginti 4 aur 3 hai. Fark neeche wale aadhe mein hai, aur use baar baar aadha karne par number 9 bachta hai. Case 2 mein ginti turant barabar hai.

## Samasya samjho

- Har tulna mein tumhari taraf **alag** numbers ki ginti hoti hai.
- Numbers mein khaali jagah aam baat hai; khabar sirf ginti ka fark hai.
- Lost aur closed dono fark samjhaate hain, par dobara sirf lost wale laane hain.

> **Note:** Yahi tareeka ginti ki jagah range ke sum ya checksum se bhi chalta hai. Unse wo rows bhi milti hain jo hain to sahi par alag hain.

## Hal tak pahuncho

### Example 1: numbers 1 se 8, museum ke paas 2, 5 aur 7, copy mein 5

1 se 8 mein 3 aur 1. 1 se 4 mein 1 aur 0, aur aadha karte karte 2 milta hai. 5 se 8 mein 2 aur 1: 5 se 6 barabar hai, 7 se 8 nahi, aur 7 milta hai.

**Kyun ye example?** Dono hisse alag hain, isliye jo ek hi hissa dekhta hai use do mein se ek record milta hai.

### Brute force

Museum ki list copy ke bagal mein hoti to numbers kaat dete. Uske liye poori list phir se laani padegi, yaani wahi raat jo koi kharch nahi karna chahta.

### Optimal

Copy ke alag numbers ki sorted list banao. 1 se `top` ki range se shuru karo. Jahan ginti barabar hai wahan sab kuch hai, kyunki copy mein kuch faaltu nahi. Jahan alag hai wahan range aadhi karo. Ek record par lagbhag 20 sawaal lagte hain, das lakh numbers mein bhi.

## Code likho

Input padho, `explain_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log top · log r) per case, m missing records hai aur extra space O(r) hai.

Aam galti: Total ko rows ki ginti se milana. Khisakte hue export ke baad ek record do baar hota hai aur doosra gaayab, aur total theek dikhta hai.

**Barabar total se kam pata chalta hai; range dar range alag keys ki barabar ginti se bahut kuch.**
