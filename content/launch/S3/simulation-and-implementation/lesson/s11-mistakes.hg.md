**"Implementation aasan hai, to isme dhyan ki zaroorat nahi."** 800 se 1200 level par ye sabse mehenga vishwas hai. Problem A ka idea aasan hai, par isse code chhota nahi hota, aur har line galat ho sakti hai. Wahan ek Wrong Answer penalty time aur baaki round ka sukoon le leta hai. Dhyan ka matlab:

- **Pehle checklist likho.** 2 minute likhna 20 minute ki debugging bachaata hai.
- **Corners haath se chalao:** khaali, size 1, ties, wrap-around, sabse badi values.
- **Type karte hue plan mat badlo.** Naya niyam pehle list me jodo, phir code karo.
- **Submit se pehle output format dobara padho:** spaces, YES ya Yes, har line me 1 jawab.

Doosri galtiyan:

**"Main grid ko usi jagah update kar sakta hoon."** Jis grid me likh rahe ho usi se padosi padhna purani aur nayi values mila deta hai. Doosra grid use karo.

**"Jawab kadam `k % len` ka state hai."** Sirf tab jab cycle kadam 0 se shuru ho. Tail ho to `start + (k - start) % len` use karo.
