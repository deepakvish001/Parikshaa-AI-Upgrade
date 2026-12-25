The hostel mess kitchen has a fixed team of `w` cooks. Orders come in and wait in one line until a cook is free. The mess is not allowed to hire a new cook per order.

**Write the class `KitchenCrew`** without using any ready executor or pool.

- `new KitchenCrew(w)` starts exactly `w` threads of its own.
- `void submit(Runnable job)` puts the job at the end of the line and returns **at once**. It never runs the job itself.
- A free cook takes the job that has waited longest and runs it. Up to `w` jobs run at the same time.
- A job may throw a `RuntimeException` (the food burnt). The cook must carry on with the next job.
- `void close()` is called once, after the last `submit`. Every job already in the line must still be run. `close()` returns only when all jobs have finished, and then the cook threads end.

The program around the class is written for you. Some jobs wait for each other, so a crew with too few cooks is noticed.
