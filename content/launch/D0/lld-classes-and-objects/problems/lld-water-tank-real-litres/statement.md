**Write the class `WaterTank`**: a tank that knows how much water it holds and says how much water really moved.

- `WaterTank(capacity)`: a new tank that can hold `capacity` litres. It starts empty.
- `fill(litres)`: pours water in. When there is not enough space, the tank takes what fits and the rest is not taken. Returns **the litres that really went in**.
- `drain(litres)`: lets water out. When there is not enough water, all that is there comes out. Returns **the litres that really came out**.
- `level()`: the litres in the tank now.
- `space()`: the litres that still fit.

`litres` is a whole number, `0` or more. A call that can move nothing returns `0` and changes nothing.

The program around your class owns many tanks at the same time, and each one has its own water. It can also pour from one tank into another. For that it calls `drain` on the first tank, gives the returned number to `fill` of the second, and puts back with `fill` whatever the second did not take. So the returned numbers must be true, or water appears from nowhere.
