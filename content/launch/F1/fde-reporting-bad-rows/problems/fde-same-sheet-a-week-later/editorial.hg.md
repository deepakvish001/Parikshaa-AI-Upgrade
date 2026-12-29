## Samasya

**Do hafton ki files ko hissa hissa milao, aur wo badlaav batao jo total chhupa leta hai.**

```text
Input
1
{"last": [{"id": "S1", "school": "G01", "age": "9"}, {"id": "S2", "school": "G01", "age": "9"}, {"id": "S3", "school": "G02", "age": "8"}, {"id": "S4", "school": "G02", "age": null}, {"id": "S5", "school": "G03", "age": "7"}], "now": [{"id": "S1", "school": "G01", "age": "9"}, {"id": "S3", "school": "G07"}, {"id": "S4", "school": "G07", "age": ""}, {"id": "S8", "school": "G08", "age": "6"}, {"id": "S9", "school": "G08", "age": null}], "columns": ["age"], "limits": {"alike": 80, "percent": 20, "least": 1, "points": 30}}

Output
{"blanks": [{"column": "age", "now": 3, "was": 1}], "gone": ["G03"], "moved": [{"now": 1, "school": "G01", "was": 2}], "new": ["G08"], "renamed": [["G02", "G07"]]}
```

Total barabar hain, 5 aur 5. Unke neeche ek school ka code naya hai, ek gaayab, ek naya, ek ne aadhe bachche khoye, aur khaali ages teen guna ho gayi.

## Samasya samjho

- Naam badalne ka saboot bachche dete hain, code nahi.
- Dono taraf se haan chahiye: purane ke zyadatar naye mein, aur naye ke zyadatar purane se.
- Do limits saath kaam karti hain, kyunki chhote school ka 20 percent ek hi bachcha hai.

> **Note:** Pichhle hafte ki file rakho, ya kam se kam uski ginti aur IDs. Uske bina somvaar subah milane ko kuch nahi hota.

## Hal tak pahuncho

### Example 1: do schools jo mila diye gaye

`G1` mein 10 bachche the aur `G2` mein 90. Ab saare 100 `G5` mein hain. `G1` ke 100 percent wahan gaye, par wo `G5` ke sirf 10 percent hain. `G2` ke liye 100 aur 90 hai. `alike` 80 ho to purana naam `G2` hai aur `G1` gaayab.

**Kyun ye example?** Ek hi taraf se poochho to dono ek hi school ka purana naam ban jaate.

### Brute force

Har gaayab code ko har naye code se rows dobara padhkar milao. Kuch codes ke liye theek hai; jab zila ek raat mein saare codes badal de, to saikdon ko saikdon se milana padta hai.

### Optimal

IDs ko school se group karo. Har gaayab code ke bachche ab kahan hain ye gino, sirf naye codes mein, aur dono hisse jaancho. Phir saare jodon ke size milao, naye naam walon ke bhi. Khaali cells column se gino aur hisse cross multiply karke milao.

## Code likho

Input padho, `what_jumped` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + sorting the codes) for n rows hai aur extra space O(n) hai.

Aam galti: Naye code wale school ko ek gaayab aur ek naya batana. Tab import 90 bachche mitata hai aur phir se banata hai, unki history ke bina.

**Hisse milao, kyunki total khada reh sakta hai jab sab kuch hil raha ho.**
