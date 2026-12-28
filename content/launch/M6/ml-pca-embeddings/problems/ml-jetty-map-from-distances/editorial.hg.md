## Samasya

**Points ke beech ke samay ki table se kagaz par points banao, aur batao ki naksha sabse zyada kitna galat hai.**

```text
Input      Output
1          4.000000 3.000000
4          -4.000000 3.000000
0 8 10 6   -4.000000 -3.000000
8 0 6 10   4.000000 -3.000000
10 6 0 8   0.000000
6 10 8 0
```

Rectangle ki sides 8 aur 6 hain. Uska centre 0 par hai, isliye kone 4 ya -4 aur 3 ya -3 par hain. Eigenvalues 4 · 16 = 64 aur 4 · 9 = 36 hain.

## Samasya samjho

- Naksha centred hai: har column ka jod 0 hai.
- Distances ko baayein daayein ka pata nahi hota, isliye sign rule chahiye.
- Worst error tabhi 0 hota hai jab sach mein koi samtal naksha ho.

> **Note:** Sach mein negative eigenvalues ka matlab hai ki table doori ke niyam todti hai, jaise jab ghaas seedha raasta dheema kar de.

## Hal tak pahuncho

### Example 1: ek line mein teen jetties

Jetties 0, 2 aur 4 par hain. Squares row 1 mein 0, 4, 16 aur row 2 mein 4, 0, 4 hain. Row averages 20/3, 8/3, 20/3 hain aur poora average 16/3 hai. Tab jetty 1 ka khud ke saath B -1/2 · (0 - 40/3 + 16/3) = 4 hai, jo (-2) · (-2) hai.

**Kyun ye example?** Isse dikhta hai ki B mein centred jagahon ke products hain, jabki jagah kisi ko pata nahi thi.

### Brute force

Loops se centre karo aur axes ko pair pair karke ghumao. 300 jetties par har round mein kareeb 45,000 pairs hain, har ek mein 900 numbers badalte hain, Python mein bahut dheema.

### Optimal

Centred points ke liye squared distance dono squared lengths ka jod hai, minus do guna dot product. Row aur column averages mein theek wahi squared lengths hoti hain, isliye unhe hatane par dot products B bachte hain. Eigenvector guna uske eigenvalue ka root ek coordinate wapas deta hai. Do sabse bade zyada tar shape bacha lete hain. Root lene se pehle `1e-6` tak ki values ko 0 maano.

## Code likho

Input padho, `draw_map` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Seedhi line par doosre eigenvalue par bharosa karna. Wo chhota sa negative number ho sakta hai, aur uska root nan hai.

**Squared distances centre hone ke baad dot products hain, aur dot products se naksha banta hai.**
