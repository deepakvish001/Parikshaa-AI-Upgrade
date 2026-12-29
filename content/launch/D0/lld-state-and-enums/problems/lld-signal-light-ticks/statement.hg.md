**`Signal` class likho**, ek traffic light jo teen colours mein ghoomti hai aur har ek ko uske apne ticks tak rakhti hai.

`Colour` enum diya hua hai: `RED`, `GREEN`, `YELLOW`. Light isi kram mein ghoomti hai, aur `YELLOW` ke baad phir `RED` aata hai.

- `Signal(red, green, yellow)`: teen numbers batate hain ki har colour kitne ticks rehta hai. Naya signal `RED` dikhata hai, uske saare ticks baaki hote hain.
- `colour()` abhi dikhne wala colour return karta hai, `Colour` ka ek constant.
- `left()` batata hai ki ye colour abhi kitne ticks aur rahega. Ye kabhi `0` nahi hota.
- `tick()` ek tick beetne deta hai: `left()` ek kam hota hai. Jab koi tick nahi bachta, agla colour turant dikhta hai, apne saare ticks ke saath. Ye kuch return nahi karta.
- `jump(colour)`: police wale haath se ye colour laga dete hain. Wo turant dikhta hai, **apne saare ticks ke saath, tab bhi jab wahi pehle se dikh raha tha**. Wahan se light hamesha ki tarah ghoomti hai. Ye kuch return nahi karta.

`colour()` ya `left()` poochhne se kuch nahi badalta. Koi ghadi nahi chal rahi: samay sirf `tick()` se beetta hai.

Tumhari class ke aas paas ka program kai crossings ke signals rakhta hai aur unhe alag alag tick karta hai, isliye ek se doosra na badle.

Naam chaaron languages mein wahi hain.
