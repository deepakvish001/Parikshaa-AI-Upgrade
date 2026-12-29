Purane parcels ke, aksar galat type hue bins se seekh kar **naye parcels ka sahi bin (`0`, `1` ya `2`) batao**.

**`sort_parcels(old, typed, new)` likho.** `old` `(n, d)` floats, `typed` `n` type kiye bins, `new` `(q, d)`. 0 se 2 tak `q` whole numbers return karo. Inputs ko mat badalna. Model tum banao.

Data ke baare mein:

- Har bin measurements mein **ek dher** hai. Dher thoda overlap karte hain, sabki shape same aur parcels lagbhag barabar.
- Measurements ki units alag hain, aur kuch saath-saath hilte hain.
- **Lagbhag har teen mein ek type kiya bin galat**, barabar nahi: kuch bins ko bahut zyada. Kaunse aur kitna, likha nahi.
- Naye parcels **sahi** bin se jaanche jaate hain, type kiye se nahi.
- Sabse paas wale purane parcels ka vote 70 percent ke aas-paas ruka, zyada parcels se bhi.

File ke saare naye parcels par:

$$\text{score} = \frac{\#\{\text{new parcels with the right bin}\}}{\#\{\text{new parcels}\}}$$

$\text{score} \ge 0.84$ par pass.
