**Bijli office ka code badlo taaki `Meter` kisi bhi tariff ke saath chale aur mahine ke beech mein tariff badal sake.** Tumhare editor mein aaj ka code hai. Teen kism ke tariff ke liye wo sahi bill deta hai, par `Meter` har tariff se uski class poochta hai.

`Tariff` interface diya hua hai. Usme ek method hai, `cost(day, night)`: din mein use hue `day` units aur raat mein use hue `night` units ka kul daam. Saara paisa paise mein hai.

- `SlabTariff(limit, low, high)`: din aur raat ke units jod liye jaate hain. Pehle `limit` units ka daam `low` har ek, baaki ka `high` har ek.
- `FlatTariff(fixed, rate)`: `fixed` ek baar, tab bhi jab kuch use nahi hua, aur har unit ka `rate`.
- `NightTariff(dayRate, nightRate)`: har day unit ka `dayRate`, har night unit ka `nightRate`.

`Meter(tariff)` bina units ke shuru hota hai.

- `use(day, night)` units jodta hai.
- `switchTo(tariff)` ab se tariff badal deta hai. **Pehle use hue units purane tariff par hi charge rehte hain.** Naya tariff `0` units se ginna shuru karta hai, isliye slab phir se shuru hota hai, tab bhi jab tariff wahi purana ho.
- `due()` ab tak ka saara daam return karta hai: do switch ke beech ka har hissa apne tariff se, sab jodkar. Isse kuch nahi badalta.

Do zarooratein nayi hain: `switchTo` jaisa upar likha hai, aur aise tariffs jo office ne nahi likhe. Program ke paas apna ek hai, `SolarTariff`. Ek hi tariff object ek saath kai meters use kar sakte hain.

Python mein method ka naam `switch_to` hai.
