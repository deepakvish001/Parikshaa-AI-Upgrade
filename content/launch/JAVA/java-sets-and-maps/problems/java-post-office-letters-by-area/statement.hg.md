Class `PigeonHoles` likho, jo chitthiyan area name se rakhe. Khana tabhi banta hai jab usme chitthi jaaye.

- `void put(String area, int id)`: chitthi `id` area ke khane ke ant mein.
- `List<Integer> show(String area)`: area ki chitthiyan daalne ke order mein **nayi** `ArrayList` mein; na hon to khaali.
- `List<Integer> take(String area)`: waise hi lautaao aur khana hata do.
- `int areas()`: kitne areas mein kam se kam ek chitthi hai.

Program har counter (do counters) ka ek object banata hai. Wo `show` ya `take` se mili list badal sakta hai, aur usse khane na badlein.
