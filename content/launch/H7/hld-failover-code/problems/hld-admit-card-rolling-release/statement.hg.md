**`release(fleet, servers, size, extra, least)` likho, jo exam board ki admit card site ka naya version servers par batch by batch daale, aur errors badhne par use wapas le.**

`servers` naamon ki list hai. Tum sirf `fleet` ke zariye kaam karte ho:

- `fleet.install(server, version)` server par `"new"` ya `"old"` daalta hai. Wo `True` lautata hai, ya `False` agar install fail hua. Sirf `"new"` fail ho sakta hai.
- `fleet.measure(names)` site ko kuch der chalne deta hai. Wo ek list lautata hai, `names` ke hi order me: har server ka ek tuple `(up, requests, errors)`, sirf usi der ka.

**Steps**

1. Kisi bhi install se pehle saare servers ko ek baar measure karo. Unke requests `r` aur errors `e` jodo; `up` par dhyan mat do. `r` kam se kam 1 hai.
2. List ke kram me agle `size` servers lo. Kam bache hon to aakhri batch chhota hota hai. Un par ek ek karke `"new"` install karo. Koi install fail ho to wahin ruko aur roll back karo.
3. Ab tak jin servers par naya version hai un **saare** servers ko measure karo, aur gate dekho. Wo band ho to roll back karo.
4. Step 2 par jaao jab tak har server par naya version na ho. Aakhri batch bhi measure hota hai. Phir `"released"` lautao.

**Gate** band hai agar inme se koi bhi baat sach ho; `R` aur `E` is ek measure ke jode hue requests aur errors hain:

- koi server `up` nahi hai;
- `R`, `least` se kam hai;
- `E/R`, `e/r + extra/100` se bada hai. Barabar theek hai. Compare exact karo, poore numbers se: dono taraf lagbhag barabar hon to floats galat ho jaate hain.

**Roll back:** jis bhi server par tumne `"new"` try kiya, us par `"old"` install karo, jo fail hua us par bhi, sabse baad wale se shuru karke. Phir se measure mat karo. `"rolled back"` lautao.

**Java, C++ aur JavaScript me.**

- Java aur C++: `measure` `Row` ki list lautata hai, jisme `up`, `requests` aur `errors` hain; Java me inhe `row.up()` ki tarah padhte hain. Numbers `long` (`long long`) hain.
- JavaScript: `measure` ek array lautata hai, jiska har item `{ up, requests, errors }` hai. Aam numbers sirf 2^53 tak exact hain, aur yahan ka product usse bada ho sakta hai, isliye `BigInt` lo.
- Java me `release` class `Releaser` ke andar hai; tumhare apne methods bhi wahin aayenge.
