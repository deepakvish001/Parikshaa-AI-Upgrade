Marks table mein har bachche ki ek row hai aur har subject ka ek column. Do tarah ke cell asli marks nahi hain:

- `nan` ("not a number"): bachcha absent tha, isliye koi mark nahi hai.
- `inf` ya `-inf` ("anant"): scaling program ne 0 se divide kiya aur ye cell bigaad diya.

Aisa ek cell poora jod kharab kar deta hai: `80 + nan` ka jawab `nan` hai, aur `80 + inf` ka `inf`. Baaki saare cell **finite** hain, matlab aam numbers.

**`subject_averages(marks)` likho.** `marks` 2-D float array hai jisme `n` rows (bachche) aur `d` columns (subjects) hain. `d` lambai ke do 1-D arrays return karo:

1. har subject ka average, sirf uske finite marks par;
2. us subject mein kitne finite marks hain.

0 mark asli mark hai aur gina jaata hai. Agar kisi subject mein ek bhi finite mark nahi, to uska average `0.0` aur ginti 0 hai. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
