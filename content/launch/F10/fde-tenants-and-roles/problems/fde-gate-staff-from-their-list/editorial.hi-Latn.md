## Idea

Customer ke paas pehle se ek jagah hai jahan log judte aur nikalte hain: unki directory. Hum doosri list nahi rakhte. Hum ek chhoti sheet rakhte hain jo **translate** karti hai: unke group ka naam hamare role me, aur hamara role permissions me. Routes sirf permission maangte hain, isliye naya role ya group ka naya naam sirf sheet badalta hai, code nahi.

## Ek-ek kadam

**1. Ek shape.** `[groups ?? []].flat()` list, akele text aur kuch nahi, teeno ko list bana deta hai. Ye shauk nahi hai: ek hi group bacha ho to kai directories `["Security"]` nahi, `"Security"` bhejti hain, aur ye kisi ek guard ke saath kisi ek din hota hai.

**2. Poora naam.** `trim` aur `toLowerCase` ke baad naam insaan ki apni society ki sheet me dhoondha jaata hai. Text par `includes` tukda poochta hai: `"security office".includes("security")` true hai, aur galat role mil jaata hai.

**3. Saare roles.** Kai roles ki permissions `Set` se judti hain. Doosre group me hone se kisi ka kuch chhinta nahi.

**4. Kuch nahi jaante, to kuch khula nahi.** Role na hona apne aap me ek jawab hai, aise sentence ke saath jispar insaan kuch kar sake. Wo unke office jaata hai, hamari support line par nahi.

## Aam galtiyan

- **Default role.** "Har koi kam se kam guard hai" yoga club ke liye bhi gate book khol deta hai.
- **Sab customers ki ek sheet.** Lotus Park me "Office" committee hai; agli society me wo safai staff ho sakta hai.
- **Unki directory me hamare role ke naam.** Unka office hamare liye groups ke naam nahi badlega.

## Customer ke yahan

Pehle hi din teen asli logon ke groups ki list maango, jaise unka system bhejta hai. Phir sheet das minute me likhi jaati hai, aur ajeeb cheezein go-live se pehle dikh jaati hain.

[[code-tabs]]
