A lab trained a small model on soil photos. In the lab it names red soil well. In the field app, with the same weights, it calls red soil clay. The review has come down to one function, which prepares the photos.

**What it is meant to do.** `photos` is an integer array of shape `(b, h, w, 3)`: `b` photos, `h` rows, `w` columns, and for every pixel its **blue, green, red** values from 0 to 255, in this order, as the camera gives them. `mean` and `std` hold three numbers each, for **red, green, blue**, in this order, as the lab wrote them down.

The model wants a float array of shape `(b, 3, h, w)`: for each photo first the whole red plane, then the green, then the blue. A pixel value $v$ of colour $c$ becomes

$$z = \frac{v / 255 - m_c}{s_c}$$

where $m_c$ is the mean and $s_c$ the spread (`std`) of that same colour.

**What is seen.** The output has the right shape. For a photo of red soil the green plane agrees with the lab's numbers to the last digit, but the red and the blue plane do not. With the old settings, where all three colours had the same mean and the same spread, everything agreed.

The program runs. **Find what is wrong and repair `prepare_photos(photos, mean, std)`.** Do not change the inputs. The rest of the program is right.
