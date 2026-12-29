Stop `0` se stop `n` tak rukne ke sabse kam total fee me pahuncho.

- Normal drive `1` se `k` stops aage jaati hai, phir rukna padta hai.
- **Poore safar me sirf ek baar** iski jagah `1` se `m` stops ki ek lambi drive.
- Stop `i` par rukne ka kharcha `fee[i]` rupaye.
- `fee[i] = -1` wala stop band hai, wahan ruk nahi sakte.

**Stop `n` tak ka sabse kam total fee lautao. Pahunch hi na sako to `-1`.**

Function `cheapestDrive(fee, k, m)` likho (Python aur C me: `cheapest_drive`), jisme `fee` me stop `1` se `n` tak ki fees hain, jo ye total lautaye.
