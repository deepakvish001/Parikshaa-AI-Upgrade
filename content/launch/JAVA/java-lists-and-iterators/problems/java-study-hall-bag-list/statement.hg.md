Hostel laundry har bag ka room number ek list mein likhti hai, jis order mein bags aate hain. Ek room ke kai bags ho sakte hain.

**Do methods likho** jo `List<Integer> bags` par kaam karte hain:

- `static boolean cancel(List<Integer> bags, int room)`: room apna **sabse pehla** bag wapas leta hai. Sirf wahi ek entry hatti hai. `true` return karo, ya `false` agar list mein us room ka koi bag nahi.
- `static int wash(List<Integer> bags, int place)`: position `place` (pehli `1` hai) wala bag dhulne ke liye nikalta hai. Uska room number return karo, ya `-1` agar aisi position nahi hai.

Program bags jodta hai, tumhare methods bulata hai, aur ant mein list print karta hai.
