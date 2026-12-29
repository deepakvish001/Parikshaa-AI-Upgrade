Odometer readings par best split nikaalo jab bahut si missing (`nan`) hon. Saari missing wali **ek saath** ek taraf jaati hain, aur wo taraf tum chunte ho.

Engine chahiye wale scooters ka hissa $p$ ho to $G = 2p(1-p)$. Sawaal $n$ mein se $n_L$ scooter left aur $n_R$ right bhejta hai, missing samet, aur uski **fall** hai

$$\text{fall} = G - \frac{n_L}{n} G_L - \frac{n_R}{n} G_R$$

**`cut_with_gaps(km, engine, least)` likho.** `km` kuch `nan` wala 1-D float array hai, `engine` 0 aur 1 ka 1-D array. Scooter left jaata hai jab `km <= cut`.

- `cut` do padosi **alag** known readings ka beech hai. Har taraf kam se kam `least` scooter, missing apni taraf gine jaate hain.
- Sabse badi fall wala **`(cut, side, fall)` return karo**; `side` `"L"` ya `"R"` hai, jahan missing jaate hain. Sabse badi se `1e-9` se kam farak wali falls barabar: tab sabse chhota `cut`, phir `"L"`.
- Koi reading missing **na** ho to bhi `side` chahiye baad ke scooters ke liye: zyada scooter wali taraf, barabar ho to `"L"`.
- Koi sawaal allowed na ho, ya sabse badi fall `1e-9` se neeche ho, to `None` return karo.

Inputs mat badalna.
