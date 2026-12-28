Ek chhota papad karkhana har din ek papad tolta hai aur likhta hai ki wo label se kitne milligram upar ya neeche hai. Maalik ko shak hai ki kisi din roller khisak kar **nayi setting** par chala gaya, aur wahin raha.

`n` numbers ki kahani do tarah se sunayi ja sakti hai:

- **Kuch nahi badla.** Ek mean saare dinon par lagta hai. Cost hai us mean se gaps ke squares ka sum.
- **Din $k$ par badla.** Din 1 se $k - 1$ ka apna mean hai, aur din $k$ se $n$ ka apna. Cost hai gaps ke squares ka sum, har gap apne hisse ke mean se, **plus `price`**. Dono hisson mein kam se kam `least` din hone chahiye.

Doosra mean hamesha thoda behtar baithta hai, sirf shor ho tab bhi. Price isliye hai ki badlaav ko apni jagah kamaani pade.

**`roller_change(x, least, price)` likho.** `x` 1-D float array hai. `day, before, after` return karo:

- Agar sabse sasta badlaav "kuch nahi badla" se **kam** cost ka hai, to uska din $k$ (din 1 se gine jaate hain) aur dono means return karo.
- Agar nahi, ya kisi din par dono taraf kaafi din nahi bachte, to din `0` aur saare dinon ka mean do baar return karo.

Jin do costs mein zyada se zyada `0.000001` ka farq ho, wo barabar hain. Barabar badlaavon mein **sabse pehla** din lo, aur agar badlaav sirf "kuch nahi badla" ke barabar ho, to kuch nahi badla. Inputs ko mat badalna.
