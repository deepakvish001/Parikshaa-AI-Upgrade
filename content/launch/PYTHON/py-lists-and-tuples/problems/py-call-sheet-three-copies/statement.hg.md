Film set par **call sheet** rows ki list hai, aur har row ek actor ke scene numbers ki list hai. Assistant director changes try karna chahta hai bina har baar asli sheet bigaade.

**Function `make_copy(sheet, kind)` likho.** Wo ye return karta hai:

- `kind == "same"`: wahi sheet doosre naam se. Har change dono mein dikhta hai.
- `kind == "outer"`: rows ki nayi list, par rows **wahi** row lists hain. Poori row jodna ya badalna private rehta hai, purani row ke andar ka change dono mein dikhta hai.
- `kind == "full"`: nayi list aur nayi rows. Koi change doosri sheet mein nahi dikhta.

Function ke aas paas ka program likha hua hai. Wo print karta hai ki copy aur original ek hi object hain ya nahi, kitni rows same position par same object hain, phir edits chalata hai aur dono sheets print karta hai.
