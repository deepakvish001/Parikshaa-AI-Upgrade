Ek post office mein do sorting counters hain. Har counter par letters area ke naam wale khaanon mein rakhe jaate hain. Khaana tabhi banta hai jab usmein letter jaata hai.

**Class `PigeonHoles` likho.**
- `void put(String area, int id)` letter `id` ko `area` ke khaane ke ant mein jodta hai.
- `List<Integer> show(String area)` us area ke letters ki **nayi** `ArrayList` deta hai, jis order mein wo rakhe gaye. Letter na hon to list khaali.
- `List<Integer> take(String area)` letters waise hi deta hai aur khaana hata deta hai.
- `int areas()` batata hai ki kitne areas mein kam se kam ek letter hai.

Class ke aas paas ka program likha hua hai. Wo har counter ke liye ek object banata hai. `show` ya `take` se mili list ko wo badal sakta hai, usse khaane nahi badalne chahiye.
