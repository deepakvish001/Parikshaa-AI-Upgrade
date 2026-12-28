Ek gaon ke cricket ground par haath se bana scoreboard har event ke liye ek chhota painted **sign** dikhata hai: four, six, wicket waghera. Khambe par laga phone har baar `14 × 14` light readings ka photo leta hai. **Naye photos ke liye sign batao.** Tareeka tum khud banaoge.

Scorer photos ke baare mein ye jaanta hai:

- Ground ke apne `k` signs hain, number `0` se `k - 1` tak. Har sign ke kuch purane photos sahi number ke saath milte hain.
- Sign halke rang ke paint se bana hai, 6 by 6 readings mein aa jaata hai, hamesha ek hi size ka aur seedha hota hai. Poora sign photo mein hota hai, par **khamba hilta hai, isliye wo kahin bhi ho sakta hai**.
- Light har photo mein badalti hai: board kitna dark hai, aur paint kitna chamakta hai.
- Shaam ko dhoop ek taraf se aati hai. Tab board **ek taraf se doosri taraf lagataar halka hota jaata hai**, kisi bhi disha mein, aur ye asar paint se bhi zyada ho sakta hai.
- Har reading mein apna thoda sa grain bhi hota hai.

Score ek test file ke saare cases ke saare naye photos par nikalta hai:

$$\text{score} = \frac{\#\{\text{new photos with the right sign}\}}{\#\{\text{new photos}\}}$$

Jawab tab pass hota hai jab $\text{score} \ge 0.85$.

**`name_signs(old, names, new)` likho.** `old` shape `(n, 14, 14)` ka float array hai, `names` mein `n` sign numbers hain, aur `new` ki shape `(q, 14, 14)` hai. `q` whole numbers return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
