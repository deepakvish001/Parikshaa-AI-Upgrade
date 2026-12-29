## Idea

Sheet do tarah se galat ho sakti hai, aur dono ka jawab alag hai. **Sheet hi** galat hai: ek column nahi hai. Tab koi row padhi nahi jaa sakti, aur office ko turant pata chalna chahiye: `400`, job nahi. **Ek row** galat hai: tab baaki 899 theek hain. Job chalta rehta hai, aur kharab row aise roop me wapas aati hai jo office ke kaam aaye.

Wo roop usi columns wali ek sheet hai. Wo rows usi me theek karke wahi file bhej dete hain: andar sirf refuse hui rows hain, isliye kuch do baar order nahi hota, aur extra columns `row` aur `problem` chhod diye jaate hain.

## Ek-ek kadam

**1. Heading padho, jagah nahi.** `heading.indexOf("size")` column ko dhoondh leta hai, institute ne use kahin bhi rakha ho.

**2. Pehle number do, phir hatao.** Ginne se pehle filter kiya to beech ki ek khaali row neeche ke har number ko khiska deti hai. Office tab row 41 theek karta hai jabki galat row 42 hai.

**3. Ek row ka ek `try`.** `addOrder` bhi fail ho sakta hai. Poore loop ke bahar ho to pehli photo jo upload nahi hui, import khatam kar degi. Loop ke andar wo ek row ki ek aur dikkat hai.

**4. Row ki saari dikkatein ek saath.** Warna wo size theek karenge, dobara bhejenge, aur tab pata chalega ki copies bhi galat hain.

**5. Saath-saath gino.** `taken` aur `refused` har row par badalte hain, isliye job se kabhi bhi poochha jaa sakta hai.

## Aam galtiyan

- Sirf `Number(copies)`: `Number("")` 0 hai aur `Number("2e1")` 20. Pehle text dekho.
- Sab ya kuch nahi. Do khaaton ke beech paise ke liye ye sahi hai; 900 photos ke liye iska matlab hai ki ek typing galti poore institute ko rok de.

## Customer se kya kahein

"Sheet jaisi hai waisi bhejo. Jo sahi hai wo aaj chhapega. Baaki ke liye ek chhoti sheet milegi, har row ke paas wajah likhi hui: usi me theek karo aur wahi bhejo."

## Poora solution

[[code-tabs]]
