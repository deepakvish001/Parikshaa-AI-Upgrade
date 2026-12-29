Film set ki **call sheet** (rows ki list, har row scene numbers ki list) ko teen tarah se copy karo.

**Function `make_copy(sheet, kind)` likho.** Wo ye return karta hai:

- `kind == "same"`: wahi sheet doosre naam se. Har change dono me dikhta hai.
- `kind == "outer"`: rows ki nayi list, par rows **wahi** row lists hain. Poori row jodna ya badalna private rehta hai, purani row ke andar ka change dono me dikhta hai.
- `kind == "full"`: nayi list aur nayi rows. Koi change doosri sheet me nahi dikhta.

Function ke aas paas ka program print karta hai ki copy aur original ek hi object hain ya nahi, kitni rows same position par same object hain, phir edits chalata hai aur dono sheets print karta hai.
