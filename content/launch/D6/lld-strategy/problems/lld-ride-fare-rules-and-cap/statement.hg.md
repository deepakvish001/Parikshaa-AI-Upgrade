**Auto stand ke fares ke liye saat classes likho**: `PerKm`, `PerMinute`, `Surge`, `Capped`, `HoursBetween`, `LongerThan` aur `FareDesk`.

Teen cheezein di hui hain. `Ride` ke fields hain `km`, `minutes`, `hour` (`0` se `23`) aur `area`. `Fare` interface mein ek method hai, `price(ride)`. `Condition` interface mein ek method hai, `matches(ride)`, jo true ya false deta hai.

Fares:

- `PerKm(base, perKm)`: `base` rupaye aur har km ke `perKm`.
- `PerMinute(perMinute, least)`: har minute ke `perMinute`, par kam se kam `least`.
- `Surge(fare, percent)`: `fare` ka daam aur uske upar uska `percent` %. Upar wala hissa neeche round hota hai.
- `Capped(fare, most)`: `fare` ka daam, par zyada se zyada `most`.

Conditions:

- `HoursBetween(start, end)`: hour `start` se lekar hour `end` se pehle tak. Jab `start` `end` se bada ho, to time aadhi raat ke paar jaata hai: `22` aur `5` mein `22`, `23`, `0` se `4` aate hain. Dono kabhi barabar nahi hote.
- `LongerThan(km)`: ride `km` km se zyada ki hai.

`FareDesk(usual)` bina rules ke shuru hota hai:

- `addRule(name, condition, fare)` rule ko aakhir mein rakhta hai. Naam pehle se ho to nayi condition aur naya fare purane ki jagah le lete hain, aur kram mein jagah wahi rehti hai.
- `dropRule(name)` aur `capRule(name, most)` `false` dete hain jab aisa rule na ho, warna `true`. `capRule` ke baad is rule ki rides zyada se zyada `most` ki hoti hain. Ek rule ko jitne cap mile wo sab saath chalte hain. Is naam ka naya `addRule` unke bina shuru hota hai.
- `charge(ride)` us pehle rule ka `name price` deta hai jo ride se match kare. Koi rule match na kare to `usual price` deta hai, `usual` fare ke daam ke saath.

**Ek hi fare object kai jagah istemal ho sakta hai**: kai rules mein, usual fare ki tarah aur doosre fares ke andar. Ek rule ka cap kahin aur mehsoos nahi hona chahiye.

Program ke paas apna ek fare aur ek condition hai, `RoundUp` aur `InArea`. Python mein methods ke naam `add_rule`, `drop_rule` aur `cap_rule` hain.
