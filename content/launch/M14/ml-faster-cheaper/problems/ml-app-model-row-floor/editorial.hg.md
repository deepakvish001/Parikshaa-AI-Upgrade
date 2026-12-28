## Samasya

**Weights ki tay ginti rakho, har row mein kam se kam `r`, aur batao kya bacha aur kya khoya.**

```text
Input       Output
1           6 5.125000
2 3 2 3 1   5 -4 0
5 -4 3      0 -2 0
1 -2 0.5
1 1 1
0 2 -1
```

5, -2 aur phir -4 rehte hain; baaki teen weights jaate hain, jisse do inputs par 6 multiplications bachti hain.

## Samasya samjho

- Size ka matlab absolute value hai: -4, 3 se taakatwar hai.
- `keep` mein safe weights bhi gine jaate hain.
- Bachat hataayi gayi jagahon se aati hai, values se nahi.

> **Note:** Floor ke bina chhote weights wali row khaali ho sakti hai, aur tab wo output har input ke liye 0 hota hai.

## Hal tak pahuncho

### Example 1: do rows, keep 3, floor 1

Rows (6, 5, 4) aur (0.2, 0.1, 0.3). Safe 6 aur 0.3 hain. Ek jagah khaali hai, aur baaki mein 5 sabse bada hai. Nayi rows (6, 5, 0) aur (0, 0, 0.3) hain. Input (1, 1, 1) par outputs 4 aur 0.3 se girte hain, isliye loss (16 + 0.09) / 2 = 8.045 hai.

**Kyun ye example?** Teeno sabse bade weights pehli row mein hain, isliye floor sach mein jawab badalta hai.

### Brute force

Agla sabse bada dhoondhne ke liye baar baar saari jagah dekho. 160000 weights mein se 32000 rakhne par ye paanch billion se zyada baar dekhna hai.

### Optimal

Har row ko ghatte size mein stable sort se ek baar lagao aur pehli `r` jagah mark karo. Unhe `-1` value do, table ko flat karo, ek baar aur sort karo aur pehli `keep - m * r` mark karo. Stable sort barabar sizes ko row, phir column ke kram mein rakhta hai, aur wahi tie rule hai. Outputs ka badlaav sirf hataaye gaye weights aur input ka product hai.

## Code likho

Input padho, `lighten` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n log(m n) + b m n) hai aur extra space O(m n) hai.

Aam galti: Poori layer ke sabse bade `keep` lekar upar se safe wale jod dena: ijaazat se zyada weights reh jaate hain.

**Pehle floor poora karo, phir bacha hua budget kharch karo.**
