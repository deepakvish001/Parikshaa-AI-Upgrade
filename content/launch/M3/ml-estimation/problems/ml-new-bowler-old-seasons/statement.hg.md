Ek naye bowler ne abhi kuch hi balls daali hain. Ek ball par wicket lene ka uska chance $\theta$ kya hai? Coach ne purane seasons mein bahut naye bowlers dekhe hain, aur pehli ball se pehle $\theta$ ke baare mein uska belief 0 se 1 tak ki values par ek curve hai:

$$\text{height}(\theta) \propto \theta^{a - 1} (1 - \theta)^{b - 1}$$

Nishaan $\propto$ ka matlab: curve ko aise scale kiya hai ki uske neeche ka area 1 ho. Numbers $a > 0$ aur $b > 0$ purane seasons se aate hain.

Phir naya bowler `balls` balls mein `wickets` wickets leta hai. $\theta$ fixed ho to balls ek doosre par depend nahi karti. Coach apna belief **update** karta hai: har $\theta$ par height ko us chance se multiply karta hai jo dekhi hui cheez ka hota agar wahi $\theta$ sach hai, aur curve ko phir se area 1 par scale karta hai.

**`bowler_forecast(a, b, wickets, balls, m, k)` likho.** Updated belief se chaar numbers return karo:

1. curve ke hisaab se $\theta$ ka mean;
2. wo $\theta$ jahan curve sabse oonchi hai. Curve 0 se 1 tak sirf girti ho to ye 0 hai, sirf chadhti ho to 1, tab bhi jab wo wahan bina limit ke badhti hai. Agar curve ki ek sabse oonchi jagah nahi hai kyunki uski **dono** powers 0 ya kam hain, to mean hi dobara return karo;
3. agli `m` balls mein **theek** `k` wickets lene ka chance;
4. unme **kam se kam** `k` wickets lene ka chance.

3 aur 4 ke liye coach koi ek $\theta$ nahi chunta: wo chance ka average poori updated curve par leta hai. `k > m` ho to dono 0 hain. `m` 100000 tak ho sakta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
