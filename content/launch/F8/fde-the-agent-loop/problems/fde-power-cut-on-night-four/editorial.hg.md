## Samasya

**Trip ko raat dar raat aise plan karo ki bijli jaane se operator ko save hui raat ke paise do baar na dene pade.**

```text
Input
1
{"towns": ["Almora", "Binsar", "Kausani"], "cuts": [{"night": 3, "when": "thinking"}]}

Output
{"asked": [1, 2, 3, 3], "nights": [{"from": "home", "night": 1, "town": "Almora"}, {"from": "Almora", "night": 2, "town": "Binsar"}, {"from": "Binsar", "night": 3, "town": "Kausani"}], "starts": 2}
```

Bijli jaate waqt raat 1 aur 2 disk par hain. Doosra start unhe padhta hai aur sirf raat 3 maangta hai, isliye `asked` 1, 2, 3, 3 hai.

## Samasya samjho

- `write` pehle file khaali karta hai aur phir bharta hai, isliye beech mein kuch achha nahi hota.
- `rename` ka koi beech nahi hota.
- Haath wali raat kho sakti hai: uska answer disk tak pahuncha hi nahi tha.

> **Note:** Asli computer par rename se pehle text ko disk tak dhakelna bhi padta hai (`flush` aur `os.fsync`), aur dono files ek hi disk par honi chahiye.

## Hal tak pahuncho

### Example 1: raat 2 ke save ke beech cut

`plan` mein raat 1 hai. Nayi list `plan.new` mein jaati hai, bijli jaati hai, aur `plan.new` mein aadhi list hai. Start par `plan` padha jaata hai: raat 1. Raat 2 phir maangi jaati hai, aur `plan.new` ke upar phir se likh diya jaata hai.

**Kyun ye example?** Tooti hui file wahan hai aur koi nuksaan nahi karti, kyunki use koi padhta nahi.

### Brute force

Kaagaz par har cut apni raat ki ek call aur ek start badhata hai. Isse pata chalta hai ki answer kya hona chahiye, par agent isse chalta nahi.

### Optimal

`plan` padho ya khaali list se shuru karo. Loop mein agli raat maango, jodo, poori list `plan.new` mein likho aur use `plan` naam do. Har raat ek write aur ek rename hai.

## Code likho

Input padho, `plan_nights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n²) per case, for the whole list is written after each night hai aur extra space O(n) hai.

Aam galti: Ek hi achhi file ke upar likhna aur agle start par error catch karna. Tab program crash nahi hota, aur chupchaap raat 1 se phir shuru karta hai.

**Apni ek hi achhi copy ke andar kabhi mat likho.**
