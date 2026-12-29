## Samasya

**Ek section ko limited lambai ke parts mein kaato, aur kisi row ko uske column names se kabhi alag mat karo.**

```text
Input
1
{"lines": ["Table 5: cover", "| screw | Nm |", "| M8 | 25 |", "| M10 | 49 |", "Dry the seat.", "Tighten crosswise.", "Look for leaks after an hour."], "size": 90}

Output
[["Table 5: cover", "| screw | Nm |", "| M8 | 25 |", "| M10 | 49 |", "Dry the seat.", "Tighten crosswise."], ["Look for leaks after an hour."]]
```

Text aur table saath mein 90 characters mein aa jaate hain, isliye pehli chhe lines ek part hain.

## Samasya samjho

- Caption mein aksar wo hota hai jo table nahi kehti: pump, unit, edition.
- Dohraya hua head har tukde mein kuch characters leta hai. Uske bina tukda kisi kaam ka nahi.
- Row kabhi nahi kaati jaati.

> **Note:** `size` chunne se pehle customer ki sabse lambi tables dekho. Table ke head se chhoti limit har row ka alag tukda bana deti hai.

## Hal tak pahuncho

### Example 1: 25 characters ke head aur 10 ki rows wali table, size 50

Table mein 7 rows hain, kul 95 characters. Ek tukde mein 2 rows ki jagah hai, 25 + 20 = 45, aur teesri se 55 ho jaata. Isliye tukdon mein 2, 2, 2 aur 1 rows hain, aur aakhri mein aage ke text ke liye 15 characters bachte hain.

**Kyun ye example?** Ye dikhata hai ki head har tukde mein apni jagah phir se leta hai.

### Brute force

Har sambhav part ko uski lines jod kar phir se naapo. Is par bharosa aasaan hai, par lambe section ke liye ye dheema hai.

### Optimal

Pehle lines ko groups mein laao: ek line, ya caption, names aur rows. Phir groups ko ek number se rakho, yaani aakhri part mein bachi jagah. Jo group aa jaaye wo andar jaata hai, jo khaali part mein aaye wo naya shuru karta hai, aur sirf usse bhi lambi table row by row kaati jaati hai, har tukde mein head ki copy ke saath.

## Code likho

Input padho, `cut_page` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n characters hai aur extra space O(n) hai.

Aam galti: Parts ko line by line bharna aur tables ko baad mein theek karna. Tab caption pehle hi doosre part mein hai, aur wapas jaane ka aasaan raasta nahi.

**Ginne se pehle tay karo ki kya saath rehna hai.**
