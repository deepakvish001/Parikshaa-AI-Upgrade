Class `Gate` aur method `run` likho: train ke liye `k` gates kholo aur baad mein band karo, aakhri khula pehle, **har** error rakhte hue.

- `Gate` try-with-resources mein chale. `new Gate(number, jams, closed)` gate `number` (1 se) banata hai. Band hone par `closed[0]` mein 1 jodta hai, aur `jams` true ho to message `gate number` wali `Exception` throw karta hai, jaise `gate 2`.
- `static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception`: gates 1 se `k` kholo. Sab khulne par `trainFails` ho to `Exception("train")` throw karo. Phir saare gates band.

Main error wo jo sabse pehle hua. Har baad wala usse **suppressed** ki tarah, order mein, judta hai. Program main error, phir suppressed print karta hai.
