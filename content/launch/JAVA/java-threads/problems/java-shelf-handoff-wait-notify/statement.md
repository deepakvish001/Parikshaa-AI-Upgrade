Between the clerk and the postman of a post office there is a shelf that holds **one letter**.

**Write the class `Shelf`** with two methods, both using `wait` and `notify` or `notifyAll` on the shelf itself:

- `synchronized void put(String letter) throws InterruptedException`: while the shelf is full, wait. Then place the letter.
- `synchronized String take() throws InterruptedException`: while the shelf is empty, wait. Then remove the letter and return it.

The program around it is written for you. Every `put` and `take` runs in its own thread. Sometimes a bell rings: the program wakes every thread sleeping on the shelf, although nothing has changed. A woken thread that still cannot work must sleep again. There is never more than one thread waiting.
