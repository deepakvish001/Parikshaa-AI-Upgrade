Ek cab app nayi fare service ko steps mein live karta hai. Step 1 mein use saari requests ka chhota hissa milta hai, agle step mein bada. Numbers ko har baar dekhne ke baad tum **roll back** karte ho, **ek step upar** jaate ho ya **dekhte rehte** ho.

Look $i$ par kul `total[i]` requests thi, aur nayi service ko unmein se $\lfloor \text{total}_i \cdot \text{share} / 100 \rfloor$ mili, jahan `share` abhi ke step ka percent hai. Nayi service ki requests ko poore release mein 1, 2, 3, … number milte hain, aur `bad` mein unke numbers hain jo fail hoti hain. (Jin numbers tak pahunche hi nahi unka koi matlab nahi.)

Fail hone ka normal chance fixed nahi hai: look $i$ par purani service `base[i]` chance se fail hui, kyunki shaam mushkil hoti hai. Do kahaniyan milayi jaati hain:

- **Theek**: har nayi request `base[i]` chance se fail hoti hai.
- **Kharab**: har nayi request `lift · base[i]` chance se fail hoti hai.

Har request apne aap fail hoti hai ya nahi. **Score** natural log hai (kharab hone par jo dikha uska chance) bhaag (theek hone par jo dikha uska chance) ka, **abhi ke step ke saare looks** par. Har step mein ye 0 se shuru hota hai. Har look ke baad ise do lines se milao:

$$\text{high} = \log \frac{1 - b}{a}, \qquad \text{low} = \log \frac{b}{1 - a}$$

- score $\ge$ `high`: `ROLLBACK` ke saath ruko.
- score $\le$ `low`: step paas. Aakhri step ke baad `FINISH` ke saath ruko; warna agla look agle step ka hai, score phir 0.
- warna aage badho. Looks khatam ho jaayein to jawab `WAIT` hai.

**`watch_ramp(shares, total, base, bad, lift, a, b)` likho.** `(verdict, look, step, sent, failed, score)` return karo: kitne looks lage, ant ka step, nayi service ko mili saari requests aur unmein se kitni fail hui (sab steps mila kar), aur aakhri score. `look` aur `step` 1 se ginte hain. Agar step bilkul aakhri look par paas hua aur wo aakhri step nahi tha, to jawab `WAIT` hai, **naye** step aur score 0 ke saath.
