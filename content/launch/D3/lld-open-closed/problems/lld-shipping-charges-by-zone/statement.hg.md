**`CityZone` aur `StateZone` classes likho aur `ShippingDesk` dobara likho**, taaki desk kisi bhi zone mein parcel bhej sake, us zone mein bhi jiski class tumne kabhi dekhi nahi.

Starter ka `ShippingDesk` do zone ko naam se jaanta hai aur unke daam uske andar likhe hain. Teesre ki jagah nahi hai.

`Zone` interface diya hua hai: `name()`, aur `charge(grams)`, yaani `grams` gram ke parcel ka daam rupaye mein.

- `CityZone(name, flat)`: 5000 gram tak `flat` (5000 shaamil), usse upar `flat` ka do guna.
- `StateZone(name, first, step)`: pehle 500 gram ke `first`, aur aage har 500 gram ya uske hisse par `step` aur. Yaani 500 gram ka daam `first` hai, 501 gram ka `first + step`.
- `ShippingDesk()` **bina kisi zone ke** shuru hota hai aur uske teen methods hain:
  - `addZone(zone)` zone jodta hai aur true deta hai. Agar desk ke paas is naam ka zone pehle se hai, to kuch nahi badalta aur false deta hai.
  - `charge(name, grams)` is naam ke zone ka daam deta hai, ya `-1` jab aisa zone na ho.
  - `cheapest(grams)` us zone ka naam deta hai jiska daam is parcel ke liye sabse kam hai. Barabari par pehle juda zone jeetta hai. Koi zone na ho to `none` deta hai.

Tumhari classes ke aas paas ka program apni class `HillZone` ke zone jodta hai. Baarish mein unka daam badh jaata hai, judne ke baad bhi. Isliye zone se daam har baar poocho.

Python mein method ka naam `add_zone` hai.
