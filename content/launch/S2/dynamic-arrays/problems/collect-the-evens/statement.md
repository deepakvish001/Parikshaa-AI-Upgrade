At the Diwali mela in Jaipur, Kabir runs the ring-toss stall. Each throw gets a score. A good throw gets points, and a throw that knocks over the bottles loses points, so a score can be **negative** or **zero**.

Tonight there is a lucky draw, and only throws with an **even** score enter it. Kabir keeps the scores of all `n` throws in a list and wants a second list with the even ones.

**Print how many scores are even, and then the even scores in the order of the throws.**

Write the function `collectEvens(v)`. It gets the list `v` of scores and returns a **new** list with the even values of `v`, in the same order. It must not change `v`. The program around it reads the input and prints the size of your list and the list.

A score is even when it divides by 2 with nothing left over. So `0`, `-4` and `12` are even, and `-7` and `9` are odd. If no score is even, print `0` and then an empty line.
