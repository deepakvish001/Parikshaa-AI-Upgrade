## Samasya

**Wo sabse chhota total nikalo jiska vaada jawab dene ka sabse achha tareeka kar sakta hai, jab host sawaal aur sach dono der se chunta ho.**

```text
Input   Output
2       5
3 2     8
3 5
0 0
0 1
1 1
4 2
3 5
0 0
0 1
1 0
1 1
```

Case 1 mein ek galti ke baad hamesha ek hi rule bachta hai, isliye use sirf do prices mein se mehnge ka darr hai, 5.

## Samasya samjho

- Jis sawaal par saare mumkin rules ek jaisa kehte hain wo kabhi paise nahi le sakta.
- Sahi jawab bata diya to wo sawaal hamesha ke liye tay ho gaya.
- Host ko ant mein ek mel khaata rule chahiye, shuru se koi rule nahi.

> **Note:** Price 1 par yahi number tay karta hai ki rules ki class online seekhi bhi ja sakti hai ya nahi. Class mein anginat rules ho kar bhi ye number chhota ho sakta hai.

## Hal tak pahuncho

### Example 1: sasta side aur mehnga side

Sawaal 1 ka price 2 hai. Jawab 0 ho to teen rules bachte hain jinke baaki sawaal 1 ke hain aur kul 1 le sakte hain. Jawab 1 ho to do rules bachte hain jo 50 wale sawaal mein alag hain. 0 kehne ka risk 2 + 50 = 52. 1 kehne ka risk max(50, 2 + 1) = 50. Wo 1 kehti hai, majority ke khilaaf.

**Kyun ye example?** Rules ka bada group zyada khatarnaak nahi hota.

### Brute force

Sawaalon, jawabon aur sach ka har order khel kar dekho; das sawaalon ke orders hi teen million se zyada hain.

### Optimal

Sirf mumkin rules ka set maayne rakhta hai. `0` aur `1` hisson wale sawaal par 0 kehne ka risk `V0` aur price + `V1` mein bada hai, 1 kehne ka ulta; wo chhota risk leti hai, aur host sabse bura sawaal. Har set "kuch sawaal tay ho gaye" jaisa hai, isliye zyada se zyada `3^n` sets hain. Unhe bits mein rakho aur har ek ko ek baar nikalo.

## Code likho

Input padho, `unavoidable_price` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(3^n n) set operations hai aur extra space O(3^n) hai.

Aam galti: Rules ki ginti ko khatra samajhna. Zyada se zyada ek haan wale saat rules sirf ek galti lete hain.

**Sabse bure order ke khilaaf game mein bache hue ki value faisla karti hai, uska size nahi.**
