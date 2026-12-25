Ek station board local trains ki delays (minutes mein) jama karta hai. Uska ek **grace** bhi hai, yaani maaf kiye gaye minutes; shuru mein wo `0` hai.

Number `low` wali **report** wo delays `d` deti hai jinke liye `d >= low + grace` ho, jis order mein add hui thi. Banate waqt report sirf ek plan hoti hai:

- `low` report banate waqt fix ho jaata hai.
- Delays aur grace wahi maane jaate hain jo report **run** hote waqt hain.
- Ek report sirf ek baar run ho sakti hai.

**Class `LateBoard` likho** jisme `void add(int d)`, `void setGrace(int g)` aur `Stream<Integer> report(int low)` hon.

Program tumhara return kiya har stream rakhta hai aur baad mein chalata hai. Jo stream pehle chal chuka hai wo `IllegalStateException` throw karta hai, aur program tab `used` print karta hai.
