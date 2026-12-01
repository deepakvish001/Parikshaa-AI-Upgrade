Worked examples 1 se 3 pehle ke sections me hain. 4th apne tests input se padhta hai. Ek clinic ke printer ne n + 1 tokens chhaape, har ek 1 se n tak numbered, to koi number dohraata hai. Pehli line tests ki ginti deti hai. Har test n deta hai, phir n + 1 tokens.

Program dohraaya number 3 tareekon se dhoondhta hai aur jaanchta hai ki teeno milte hain:

- **Floyd:** ye sirf padhta hai.
- **Sign marking:** value v index v ko mark karti hai. Ye us pehli value par rukta hai jiska index pehle se marked hai, phir `abs` se array wapas theek karta hai.
- **Cyclic sort:** value v index v par jaati hai. Ye copy par kaam karta hai, aur tab rukta hai jab kisi value ki seat par uski hi copy baithi ho.

| test | tokens | dohraaya | Floyd steps |
|---|---|---|---|
| 1 | 2 6 4 1 3 5 4 | 4 | 6 |
| 2 | 3 1 3 3 | 3 | 2 |
| 3 | 1 1 | 1 | 2 |
| 4 | 7 2 8 5 1 6 3 4 6 | 6 | 12 |

Test 2 me 3 ki 3 copies hain, aur 2 gaayab hai, phir bhi saare 3 tareeke milte hain. Test 3 sabse chhota case hai, n = 1. "array unchanged: yes" dikhata hai ki sign wale tareeke ne input wapas theek kar diya.

Jab likhna mana ho to Floyd lo, 1 chhote pass ke liye marking, aur jab gaayab numbers bhi chahiye to cyclic sort.

> **Note:** Floyd ko chahiye ki har value ek valid index ho aur koi value 0 na ho. Use karne se pehle dono jaancho.
