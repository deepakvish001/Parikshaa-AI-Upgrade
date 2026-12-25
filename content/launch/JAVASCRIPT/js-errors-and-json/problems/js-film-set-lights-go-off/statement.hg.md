Film set par har take ko lights chahiye. Take ke baad lights off honi hi chahiye, **take chahe jaise khatam ho**.

**Function `shoot(set)` likho.** Ye karta hai:

1. `set.lightsOn()` call karo.
2. `set.roll()` call karo. Wo ya to text return karta hai ya `Error` throw karta hai.
3. Agar text return hua, to `shoot` ka result wahi text hai.
4. Agar aisa error throw hua jiska `name` `"PowerCut"` hai, to `shoot` use handle nahi karta: wahi error caller tak jaata hai.
5. Koi aur error throw hua to result `"retake: "` aur uske baad error ka message hai.
6. Har haal mein roll ke baad `set.lightsOff()` call karo.
7. Lights off hone ke baad `set.overtime()` poochho. Agar `true` hai to result `"pack up"` hai. Ye text, retake aur power cut tak ko **replace** kar deta hai.

Set likha hua hai. Wo har call record karta hai, aur program record aur `shoot` se jo nikla wo print karta hai.
