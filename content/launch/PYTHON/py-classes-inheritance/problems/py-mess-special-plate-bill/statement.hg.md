Ek hostel mess mein plain plates, special plates aur feast plates milti hain. Class `Plate` likhi hui hai: usme naam hai, ginti `served` hai, sab plates ka saanjha daam `Plate.base` hai, aur methods `cost()`, `label()` aur `serve()` hain.

**Do classes likho.**

- `SpecialPlate(Plate)`, jo `SpecialPlate(name, extra)` se banti hai. Iska `cost()` plain plate ka cost plus `extra` hai. Iska `label()` plain label ke baad `+` hai.
- `FeastPlate(SpecialPlate)`, jo `FeastPlate(name, extra, sweet)` se banti hai. Iska `cost()` special plate ka cost plus `sweet` hai. Iska `label()` special label ke baad `!` hai.

Daam `Plate.base` **program chalte hue badal sakta hai**, aur har plate ko naya daam turant maanna hai. `serve()` teeno kinds ke liye chalta rehna chahiye.
