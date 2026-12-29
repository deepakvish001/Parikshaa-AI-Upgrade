Class `Innings` likho: save ki hui cricket innings jo banne ke baad **kabhi na badle**, chahe program apni arrays aur lists badalta rahe.

- `Innings(int[] runs, List<String> batters)`
- `int at(int i)`: ball `i` (`0` se) ke runs.
- `int total()`: saare runs ka sum.
- `int[] runs()`: saari balls ke runs.
- `List<String> batters()`: naam order mein. Caller lautayi list badalne ki koshish kar sakta hai; wo `UnsupportedOperationException` se mana kar sakti hai.
- `Innings with(int i, int r)`: is jaisi **nayi** innings, bas ball `i` ke `r` runs.

Program likha hua hai. Wo apni ek array aur ek list, aur `1` se numbered saved innings rakhta hai.
