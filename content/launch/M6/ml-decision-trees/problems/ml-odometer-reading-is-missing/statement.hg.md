Ek garage ko ek aisa sawaal chahiye jo bataye ki kis scooter ko naya engine lagega: "kya odometer zyada se zyada `cut` km par hai?" Kai odometer toote hain, isliye unki reading gayab hai (`nan`). Gayab reading wale saare scooter **ek saath** ek hi taraf jaate hain, aur taraf tum chunte ho.

Jis dher mein $p$ hissa scooters ko engine chahiye, uski Gini impurity $G = 2p(1-p)$ hai. Ek sawaal $n$ mein se $n_L$ scooter left aur $n_R$ right bhejta hai, gayab reading wale bhi ginkar, aur uska **fall** hai

$$\text{fall} = G - \frac{n_L}{n} G_L - \frac{n_R}{n} G_R$$

**`cut_with_gaps(km, engine, least)` likho.** `km` 1-D float array hai jisme kuch `nan` hain, `engine` 0 aur 1 ka 1-D array. Scooter left jaata hai jab `km <= cut`.

- `cut` do padosi **alag** readings ka beech hai. Har taraf kam se kam `least` scooter chahiye, gayab reading wale us taraf gine jaate hain jahan wo bheje gaye.
- Sabse bade fall wala `(cut, side, fall)` return karo; `side` `"L"` ya `"R"` hai, jahan gayab wale jaate hain. Sabse bade fall se `1e-9` se kam door wale falls uske barabar hain: tab sabse chhota `cut` jeetta hai, phir `"L"`.
- Agar **koi** reading gayab nahi, to bhi baad mein aane wale scooters ke liye `side` chahiye: wo taraf do jahan zyada scooter hain, dono barabar hon to `"L"`.
- `None` return karo jab koi sawaal allowed nahi ya sabse bada fall `1e-9` se kam hai.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
